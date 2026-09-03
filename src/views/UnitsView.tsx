import { Photo } from "@/components/ui/Photo";
import { ui, fill } from "@/content/ui";
import { href } from "@/lib/routes";
import { units, doorClass } from "@/data/units";
import { siteConfig } from "@/config/site";
import { gateShot } from "@/data/gallery";

import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { AmenityList } from "@/components/sections/AmenityList";
import { CtaBand } from "@/components/sections/CtaBand";
import { blurBackdrop } from "@/lib/image-style";

/**
 * One page for all three room types rather than a detail page each. With six
 * rooms and one photo set, separate pages would each have been a paragraph and
 * three pictures; anchored blocks let a guest compare them by scrolling.
 */
export function UnitsView() {
  return (
    <>
      <PageHero
        eyebrow={ui.units.eyebrow}
        title={ui.units.title}
        subtitle={ui.units.subtitle}
        image={gateShot}
        crumbs={[{ label: ui.nav.home, href: href("home") }, { label: ui.nav.units }]}
      />

      {/* Rates first — it is the question everyone arrives with. */}
      <Section tone="light" className="pt-16 md:pt-20">
        <div className="shell">
          <h2 className="display text-[clamp(1.75rem,4vw,2.75rem)] text-ink">
            {ui.units.compareTitle}
          </h2>
          <Reveal className="mt-10 overflow-x-auto">
            <table className="w-full min-w-120 border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/15 text-xs tracking-wide text-ink/50 uppercase">
                  <th className="py-4 pr-4 font-semibold">{ui.units.colUnit}</th>
                  <th className="px-4 py-4 font-semibold">{ui.units.colGuests}</th>
                  <th className="py-4 pl-4 text-right font-semibold">
                    {ui.units.colPrice}
                  </th>
                </tr>
              </thead>
              <tbody>
                {units.map((unit) => (
                  <tr key={unit.slug} className="border-b border-ink/10">
                    <td className="py-4 pr-4">
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className={`h-5 w-1.5 rounded-full ${doorClass[unit.door].bg}`}
                        />
                        <a
                          href={`#${unit.slug}`}
                          className="font-bold tracking-tight text-ink underline-offset-4 hover:underline"
                        >
                          {unit.kind} {unit.name}
                        </a>
                      </span>
                    </td>
                    <td className="px-4 py-4 tabular-nums text-ink/70">
                      {unit.maxGuests}
                    </td>
                    <td className="py-4 pl-4 text-right font-bold tabular-nums text-ink">
                      {unit.pricePerNight} lei
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/55">
            {ui.units.priceNote}
          </p>
        </div>
      </Section>

      {/* One block per type, alternating tone so the three stay distinct. */}
      {units.map((unit, index) => (
        <Section
          key={unit.slug}
          id={unit.slug}
          tone={index % 2 === 0 ? "dark" : "soft"}
          className="scroll-mt-24"
        >
          <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p
                  className={`eyebrow flex items-center gap-3 ${doorClass[unit.door].text}`}
                >
                  <span
                    aria-hidden
                    className={`h-px w-8 ${doorClass[unit.door].bg}`}
                  />
                  {unit.kind}
                </p>
                <h2 className="display mt-4 text-[clamp(2rem,5vw,3.25rem)]">
                  {unit.name}
                </h2>
                <p className="mt-4 text-lg text-bone/70">{unit.tagline}</p>

                <div className="mt-8 space-y-4 leading-relaxed text-bone/60">
                  {unit.intro.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-y border-bone/12 py-5 text-sm">
                  <div className="flex items-center gap-2">
                    <Icon name="Users" className="size-4 text-bone/35" />
                    <dd>
                      {unit.maxGuests} {ui.common.guests}
                    </dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="BedDouble" className="size-4 text-bone/35" />
                    <dd>{unit.beds.join(" · ")}</dd>
                  </div>
                  <div className="ml-auto font-bold tabular-nums">
                    {unit.pricePerNight} lei
                    <span className="ml-1 text-xs font-medium text-bone/45">
                      {ui.common.perNight}
                    </span>
                  </div>
                </dl>

                <h3 className="eyebrow mt-8 text-bone/40">
                  {ui.units.detailAmenities}
                </h3>
                <AmenityList
                  ids={[...unit.amenities].slice(0, 10)}
                  columns={2}
                  className="mt-5"
                />

                <ButtonLink href={href("booking")} size="lg" icon="ArrowRight" className="mt-10">
                  {fill(ui.units.bookThis, { name: unit.name })}
                </ButtonLink>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <RevealGroup className="grid grid-cols-2 gap-3 md:gap-4">
                {unit.photos.slice(0, 4).map((photo, i) => (
                  <RevealItem
                    key={photo.src}
                    className={i === 0 ? "col-span-2 aspect-3/2" : "aspect-4/3"}
                  >
                    <div
                      style={blurBackdrop(photo.blurDataURL)}
                      className="relative size-full overflow-hidden rounded-xl bg-ink bg-cover bg-center"
                    >
                      <Photo
                        src={photo.src}
                        alt={`${unit.kind} ${unit.name} — Pensiunea Arada`}
                        fill
                        sizes={
                          i === 0
                            ? "(min-width: 1024px) 58vw, 100vw"
                            : "(min-width: 1024px) 29vw, 50vw"
                        }
                        className="object-cover"
                      />
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
              <p className="mt-4 text-xs text-bone/35">
                Fotografiile arată camere din pensiune și pot diferi în detalii
                de la o cameră la alta.
              </p>
            </div>
          </div>
        </Section>
      ))}

      <Section tone="light" className="py-16 md:py-20">
        <div className="shell flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-lg leading-relaxed text-ink/70">
            Nu sunteți sigur ce cameră vi se potrivește? Sunați-ne la{" "}
            <a
              href={`tel:${siteConfig.phones[0].raw}`}
              className="font-bold text-ink underline underline-offset-4"
            >
              {siteConfig.phones[0].display}
            </a>{" "}
            și vă spunem ce avem liber pentru datele dumneavoastră.
          </p>
          <ButtonLink href={href("booking")} variant="outlineDark" icon="ArrowRight">
            {ui.common.bookNow}
          </ButtonLink>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
