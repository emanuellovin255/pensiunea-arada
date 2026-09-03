import { Photo } from "@/components/ui/Photo";
import Link from "next/link";
import { ui } from "@/content/ui";
import { href } from "@/lib/routes";
import { units, priceFrom } from "@/data/units";
import { amenityCategories, amenitiesByCategory } from "@/data/amenities";
import { heroSlides, galleryTeaser, courtyardLounge, galleryItems } from "@/data/gallery";
import { attractions } from "@/data/city-guide";
import { siteConfig } from "@/config/site";

import { Hero } from "@/components/hero/Hero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Marquee } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { UnitCard } from "@/components/sections/UnitCard";
import { AmenityList } from "@/components/sections/AmenityList";
import { CtaBand } from "@/components/sections/CtaBand";
import { blurBackdrop } from "@/lib/image-style";

/** The four things guests actually mention, each tied to a real amenity. */
const REASONS = [
  {
    icon: "CircleParking",
    title: "Parcare în curte",
    body: "Iluminată toată noaptea, gratuită, în incintă. Mașina nu rămâne pe DN 7.",
  },
  {
    icon: "BusFront",
    title: "Nu intrați în oraș",
    body: "250 de metri de la intrarea în Arad dinspre Deva. Opriți, dormiți, plecați mai departe.",
  },
  {
    icon: "CreditCard",
    title: "Plătiți cu cardul",
    body: "Visa, MasterCard și Maestro — sau numerar, cum vă e mai comod.",
  },
  {
    icon: "PawPrint",
    title: "Veniți și cu câinele",
    body: "Animalele mici și medii sunt binevenite, cu acordul proprietarului.",
  },
];

export function HomeView() {
  return (
    <>
      <Hero slides={heroSlides} priceFrom={priceFrom} />

      <div className="border-y border-bone/10 bg-ink-soft">
        <Marquee
          items={[
            "Pensiunea Arada",
            "Calea Radnei 197",
            "DN 7",
            "Arad",
            "3 stele",
          ]}
        />
      </div>

      {/* Intro — the position on DN 7 is the whole proposition, so it leads. */}
      <Section tone="light">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-amber-dark">{ui.home.introEyebrow}</p>
              <h2 className="display mt-5 text-[clamp(1.9rem,4.6vw,3.4rem)] text-ink">
                {ui.home.introTitle}
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/65">
                {ui.home.introBody}
              </p>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-8 border-t border-ink/10 pt-10 sm:grid-cols-3">
              <RevealItem>
                <p className="display text-4xl text-ink">
                  <Counter to={siteConfig.rooms} />
                </p>
                <p className="mt-2 text-sm text-ink/55">{ui.home.statsRooms}</p>
              </RevealItem>
              <RevealItem>
                <p className="display text-4xl text-ink tabular-nums">
                  {siteConfig.booking.score}
                </p>
                <p className="mt-2 text-sm text-ink/55">{ui.home.statsScore}</p>
              </RevealItem>
              <RevealItem>
                <p className="display text-4xl text-ink">
                  {ui.home.statsStarsValue}
                </p>
                <p className="mt-2 text-sm text-ink/55">{ui.home.statsStars}</p>
              </RevealItem>
            </RevealGroup>

            <Reveal delay={0.1} className="mt-10">
              <ButtonLink
                href={href("about")}
                variant="outlineDark"
                icon="ArrowRight"
              >
                {ui.common.readMore}
              </ButtonLink>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal direction="left">
              <Parallax className="aspect-3/2 rounded-2xl lg:aspect-3/4" amount={8}>
                <div
                  aria-hidden
                  style={blurBackdrop(courtyardLounge.blurDataURL)}
                  className="absolute inset-0 bg-cover bg-center"
                />
                <Photo
                  src={courtyardLounge.src}
                  alt={courtyardLounge.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Rooms */}
      <Section tone="dark" id="camere">
        <div className="shell">
          <SectionHeading
            eyebrow={ui.home.unitsEyebrow}
            title={ui.home.unitsTitle}
            body={ui.home.unitsBody}
            action={
              <ButtonLink href={href("units")} variant="outline" icon="ArrowRight">
                {ui.common.viewAll}
              </ButtonLink>
            }
          />
          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {units.map((unit) => (
              <RevealItem key={unit.slug} className="flex">
                <UnitCard unit={unit} className="w-full" />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Why Arada */}
      <Section tone="soft">
        <div className="shell">
          <SectionHeading eyebrow={ui.home.whyEyebrow} title={ui.home.whyTitle} />
          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((reason) => (
              <RevealItem key={reason.title} className="bg-ink-soft p-7">
                <Icon name={reason.icon} className="size-6 text-amber" />
                <h3 className="mt-5 text-lg font-bold tracking-tight">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/55">
                  {reason.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Amenities */}
      <Section tone="dark">
        <div className="shell">
          <SectionHeading
            eyebrow={ui.home.amenitiesEyebrow}
            title={ui.home.amenitiesTitle}
            action={
              <ButtonLink
                href={href("amenities")}
                variant="outline"
                icon="ArrowRight"
              >
                {ui.common.viewAll}
              </ButtonLink>
            }
          />
          <RevealGroup className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-4">
            {amenityCategories.map((category) => (
              <RevealItem key={category.id}>
                <h3 className="text-lg font-bold tracking-tight">
                  {category.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/50">
                  {category.blurb}
                </p>
                <AmenityList
                  ids={amenitiesByCategory(category.id)
                    .slice(0, 4)
                    .map((a) => a.id)}
                  columns={1}
                  className="mt-6"
                />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Gallery teaser */}
      <Section tone="soft">
        <div className="shell">
          <SectionHeading
            eyebrow={ui.home.galleryEyebrow}
            title={ui.home.galleryTitle}
            action={
              <ButtonLink
                href={href("gallery")}
                variant="outline"
                icon="ArrowRight"
              >
                {ui.common.seePhotos}
              </ButtonLink>
            }
          />
        </div>
        <RevealGroup className="mt-14 grid grid-cols-2 gap-3 px-3 md:grid-cols-3 md:gap-4 md:px-4">
          {galleryTeaser.map((item, i) => (
            // Fixed ratios, because letting each photo set its own row height
            // meant a single portrait shot stretched the whole row it landed in.
            // The featured tile fills the two rows it spans, which works out to
            // roughly the same 4:3 as its neighbours.
            <RevealItem
              key={item.src}
              className={
                i === 0
                  ? "col-span-2 aspect-3/2 md:row-span-2 md:aspect-auto"
                  : "aspect-3/2"
              }
            >
              <Link
                href={href("gallery")}
                style={blurBackdrop(item.blurDataURL)}
                className="group relative block size-full overflow-hidden rounded-xl bg-ink bg-cover bg-center"
              >
                <Photo
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes={
                    i === 0
                      ? "(min-width: 768px) 66vw, 100vw"
                      : "(min-width: 768px) 33vw, 50vw"
                  }
                  className="size-full object-cover transition-transform duration-[0.9s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="shell mt-8 text-center text-sm text-bone/45">
          {galleryItems.length} fotografii în galerie
        </div>
      </Section>

      {/* City guide */}
      <Section tone="light">
        <div className="shell">
          <SectionHeading
            eyebrow={ui.home.cityEyebrow}
            title={ui.home.cityTitle}
            body={ui.home.cityBody}
            tone="light"
            action={
              <ButtonLink
                href={href("city")}
                variant="outlineDark"
                icon="ArrowRight"
              >
                {ui.common.readMore}
              </ButtonLink>
            }
          />
          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.slice(0, 3).map((attraction) => (
              <RevealItem key={attraction.id} className="bg-bone p-7">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-dark uppercase">
                  <Icon name="MapPin" className="size-3.5" />
                  {attraction.drive}
                </p>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {attraction.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {attraction.blurb}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <CtaBand />

      <div className="border-t border-bone/10 bg-ink-soft">
        <Marquee
          items={[
            siteConfig.phones[0].display,
            "Rezervări",
            siteConfig.email,
            "Calea Radnei 197",
          ]}
        />
      </div>
    </>
  );
}
