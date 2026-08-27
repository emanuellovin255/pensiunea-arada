import { siteConfig } from "@/config/site";

export type WhatsAppEnquiry = {
  unitName?: string;
  checkIn?: Date;
  checkOut?: Date;
  adults?: number;
  children?: number;
  name?: string;
  nights?: number;
  total?: number;
};

const dateFmt = new Intl.DateTimeFormat("ro-RO", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

/**
 * Builds a wa.me link with the enquiry already written out. Called both from
 * the booking form (full details) and from plain "message us" buttons (no
 * details), so every field is optional.
 */
export function whatsappUrl(enquiry: WhatsAppEnquiry = {}) {
  const hasDetails = Boolean(
    enquiry.unitName || enquiry.checkIn || enquiry.checkOut || enquiry.adults,
  );

  const lines: string[] = [
    hasDetails
      ? "Bună ziua! Aș dori să verific disponibilitatea la Pensiunea Arada."
      : "Bună ziua! Aș dori informații despre cazarea la Pensiunea Arada.",
    "",
  ];

  if (enquiry.unitName) lines.push(`Cameră: ${enquiry.unitName}`);
  if (enquiry.checkIn) lines.push(`Check-in: ${dateFmt.format(enquiry.checkIn)}`);
  if (enquiry.checkOut)
    lines.push(`Check-out: ${dateFmt.format(enquiry.checkOut)}`);
  if (enquiry.nights)
    lines.push(`Durata: ${plural(enquiry.nights, "noapte", "nopți")}`);

  if (enquiry.adults) {
    const parts = [plural(enquiry.adults, "adult", "adulți")];
    if (enquiry.children)
      parts.push(plural(enquiry.children, "copil", "copii"));
    lines.push(`Persoane: ${parts.join(", ")}`);
  }

  if (enquiry.total) lines.push(`Total estimat: ${enquiry.total} lei`);
  if (enquiry.name) lines.push(`Nume: ${enquiry.name}`);

  lines.push("", "Mulțumesc!");

  const text = lines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}
