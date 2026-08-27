"use server";

import { Resend } from "resend";
import { headers } from "next/headers";
import { siteConfig } from "@/config/site";
import { unitBySlug } from "@/data/units";
import { bookingSchema, type BookingResult } from "@/lib/booking-schema";
import { ui } from "@/content/ui";

/**
 * Per-IP throttle. In-memory, so it resets on deploy and is per-instance —
 * enough for a property site with a handful of enquiries a day, and it costs
 * nothing. Swap for a shared store if the site ever runs multi-region.
 */
const recent = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 500) {
    for (const [key, times] of recent) {
      if (times.every((t) => now - t > WINDOW_MS)) recent.delete(key);
    }
  }
  return hits.length > MAX_PER_WINDOW;
}

const dateFmt = new Intl.DateTimeFormat("ro-RO", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const formatDate = (value: string) => dateFmt.format(new Date(value));

export async function sendBooking(formData: FormData): Promise<BookingResult> {
  const raw = Object.fromEntries(formData);
  const parsed = bookingSchema().safeParse({
    ...raw,
    adults: Number(raw.adults),
    children: Number(raw.children),
    terms: raw.terms === "true" || raw.terms === "on",
    elapsed: raw.elapsed === undefined ? undefined : Number(raw.elapsed),
  });
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { status: "invalid", errors };
  }

  const data = parsed.data;

  // Bots either trip the honeypot or submit faster than a human can type.
  if (data.website) return { status: "success" };
  if (typeof data.elapsed === "number" && data.elapsed < 2500) {
    return { status: "success" };
  }

  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerList.get("x-real-ip") ??
    "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: ui.booking.errorBody };
  }

  const unit = unitBySlug(data.unit);
  const nights = Math.round(
    (new Date(data.checkOut).getTime() - new Date(data.checkIn).getTime()) /
      86_400_000,
  );
  const total = unit ? unit.pricePerNight * nights : null;

  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.BOOKING_FROM_EMAIL ??
    `${siteConfig.name} <onboarding@resend.dev>`;

  if (!apiKey) {
    // Local development without credentials: log it so the flow is still
    // testable end to end, and tell the caller it did not actually send.
    console.warn("[booking] RESEND_API_KEY is not set — enquiry not emailed:", {
      ...data,
      nights,
      total,
    });
    return { status: "error", message: ui.booking.errorBody };
  }

  const rows: [string, string][] = [
    ["Nume", data.name],
    ["Telefon", data.phone],
    ["E-mail", data.email],
    ["Cameră", unit ? `${unit.kind} ${unit.name}` : data.unit],
    ["Check-in", formatDate(data.checkIn)],
    ["Check-out", formatDate(data.checkOut)],
    ["Nopți", String(nights)],
    [
      "Persoane",
      `${data.adults} ${data.adults === 1 ? "adult" : "adulți"}${
        data.children
          ? `, ${data.children} ${data.children === 1 ? "copil" : "copii"}`
          : ""
      }`,
    ],
  ];
  if (total) rows.push(["Total estimat", `${total} lei`]);

  const ownerHtml = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;max-width:560px;color:#16171a">
      <p style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#cf9a00;margin:0 0 8px">
        Cerere de rezervare
      </p>
      <h1 style="font-size:24px;margin:0 0 24px;letter-spacing:-.02em">${escapeHtml(data.name)}</h1>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 0;color:#6b6b6b;width:40%">${label}</td>
            <td style="padding:8px 0;font-weight:600">${escapeHtml(value)}</td>
          </tr>`,
          )
          .join("")}
      </table>
      ${
        data.message
          ? `<div style="margin-top:20px;padding:16px;background:#f4f2ed;border-radius:12px">
               <p style="margin:0 0 6px;font-size:12px;color:#6b6b6b">Mesaj</p>
               <p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(data.message)}</p>
             </div>`
          : ""
      }
    </div>`;

  const guestHtml = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;max-width:560px;color:#16171a">
      <h1 style="font-size:22px;margin:0 0 16px;letter-spacing:-.02em">
        Am primit cererea dumneavoastră
      </h1>
      <p style="font-size:14px;line-height:1.7;margin:0 0 20px">
        Vă mulțumim că ne-ați scris. Verificăm disponibilitatea pentru
        ${formatDate(data.checkIn)} – ${formatDate(data.checkOut)} și revenim cu
        confirmarea în cel mai scurt timp. Dacă vă grăbiți, sunați-ne la
        ${siteConfig.phones[0].display}.
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows
          .slice(3)
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:6px 0;color:#6b6b6b;width:40%">${label}</td>
            <td style="padding:6px 0;font-weight:600">${escapeHtml(value)}</td>
          </tr>`,
          )
          .join("")}
      </table>
      <p style="font-size:12px;color:#6b6b6b;margin:24px 0 0">
        ${siteConfig.legalName} · ${siteConfig.address.street}, ${siteConfig.address.city} ·
        ${siteConfig.phones[0].display}
      </p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to: siteConfig.email,
      replyTo: data.email,
      subject: `Rezervare ${unit?.name ?? ""} · ${data.name} · ${formatDate(data.checkIn)}`,
      html: ownerHtml,
    });
    if (result.error) throw new Error(result.error.message);

    // The guest confirmation is a courtesy — if it fails, the enquiry has
    // already reached the owner, so the visitor still sees a success.
    await resend.emails
      .send({
        from,
        to: data.email,
        subject: `${siteConfig.name} — am primit cererea dumneavoastră`,
        html: guestHtml,
      })
      .catch((error) => console.error("[booking] guest copy failed:", error));

    return { status: "success" };
  } catch (error) {
    console.error("[booking] send failed:", error);
    return { status: "error", message: ui.booking.errorBody };
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
