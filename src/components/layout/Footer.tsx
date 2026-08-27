import Link from "next/link";
import { siteConfig, directionsUrl } from "@/config/site";
import { ui } from "@/content/ui";
import { href, type PageKey } from "@/lib/routes";
import { whatsappUrl } from "@/lib/whatsapp";
import { Wordmark } from "@/components/layout/Wordmark";
import { Icon, FacebookIcon } from "@/components/ui/Icon";

const EXPLORE: PageKey[] = ["about", "amenities", "gallery", "city", "faq"];
const LEGAL: PageKey[] = ["terms", "privacy", "cookies"];

export function Footer() {
  const linkClass = "text-sm text-bone/55 transition-colors hover:text-bone";

  return (
    <footer className="border-t border-bone/10 bg-ink pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-0">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark className="text-base text-bone" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone/55">
              {ui.footer.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-bone/15 px-4 py-2 text-sm font-medium text-bone/75 transition-colors hover:border-bone/40 hover:text-bone"
              >
                <FacebookIcon className="size-4" />
                Facebook
              </a>
              <a
                href={siteConfig.booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-bone/15 px-4 py-2 text-sm font-medium text-bone/75 transition-colors hover:border-bone/40 hover:text-bone"
              >
                <Icon name="Star" className="size-4 text-amber" />
                {siteConfig.booking.score} / 10
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="eyebrow text-amber">{ui.footer.bookings}</h3>
            <ul className="mt-6 space-y-4">
              {siteConfig.phones.map((phone) => (
                <li key={phone.raw}>
                  <a
                    href={`tel:${phone.raw}`}
                    className="flex items-center gap-3 text-lg font-bold tracking-tight text-bone transition-colors hover:text-amber"
                  >
                    <Icon name="Phone" className="size-4 text-bone/40" />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-sm text-bone/70 transition-colors hover:text-bone"
                >
                  <Icon name="Mail" className="size-4 text-bone/40" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-bone/70 transition-colors hover:text-bone"
                >
                  <Icon name="MessageCircle" className="size-4 text-bone/40" />
                  {ui.common.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-bone/70 transition-colors hover:text-bone"
                >
                  <Icon
                    name="MapPin"
                    className="mt-0.5 size-4 shrink-0 text-bone/40"
                  />
                  <span>
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.postalCode}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 md:col-span-4">
            <div>
              <h3 className="eyebrow text-bone/40">{ui.nav.units}</h3>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link href={href("units")} className={linkClass}>
                    Camere și tarife
                  </Link>
                </li>
                <li>
                  <Link href={href("booking")} className={linkClass}>
                    {ui.nav.booking}
                  </Link>
                </li>
                <li>
                  <Link href={href("contact")} className={linkClass}>
                    {ui.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="eyebrow text-bone/40">{ui.footer.explore}</h3>
              <ul className="mt-5 space-y-3">
                {EXPLORE.map((key) => (
                  <li key={key}>
                    <Link href={href(key)} className={linkClass}>
                      {ui.nav[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-bone/10 pt-8 text-xs text-bone/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}.{" "}
            {ui.footer.rights}.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((key) => (
              <li key={key}>
                <Link
                  href={href(key)}
                  className="transition-colors hover:text-bone"
                >
                  {ui.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
