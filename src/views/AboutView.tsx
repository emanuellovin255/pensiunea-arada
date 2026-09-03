import { Photo } from "@/components/ui/Photo";
import { href } from "@/lib/routes";
import { houseRules, rulesWarning } from "@/data/faq";
import { practical } from "@/data/city-guide";
import { media } from "@/data/images.generated";
import { gateShot, courtyardLounge } from "@/data/gallery";

import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { ui } from "@/content/ui";
import { blurBackdrop } from "@/lib/image-style";

const story = [
  "Pensiunea Arada e la kilometrul zero al Aradului dinspre răsărit: pe DN 7, la 250 de metri după intrarea în oraș venind dinspre Deva și București, pe partea dreaptă. E genul de loc pe care îl cauți la ora unsprezece seara, când mai ai patru sute de kilometri de făcut a doua zi și nu vrei să intri în oraș ca să dormi.",
  "Cele șase camere au fost modernizate în 2013 și au rămas de atunci dotate ca într-un hotel: saltele ortopedice, baie proprie cu duș, televizor LCD cu cablu, aer condiționat, încălzire centrală și internet wireless. Prețul, în schimb, a rămas de pensiune.",
  "Fiecare cameră are ușa ei, vopsită în culoarea ei, și dă direct în curte. Nu treceți prin recepție, nu treceți prin holuri, nu treceți pe lângă nimeni. Parcați la doi pași de ușă, în curtea iluminată, și intrați.",
];

const courtyard = {
  title: "Curtea, terasa și mașina dumneavoastră",
  body: "Curtea e amenajată cu gazon, mese și un loc de picnic, iar terasa interioară e locul unde se bea cafeaua dimineața. În camere nu se fumează — afară, oricând.",
  access:
    "Parcarea e în incintă, gratuită și iluminată toată noaptea, iar poarta se închide peste noapte. Există rampă de acces pentru persoanele cu mobilitate redusă, iar la fața locului găsiți și un mini-market pentru ce v-a mai rămas de cumpărat.",
};

export function AboutView() {
  // The only two portrait originals in the set — the frames are 2:3 to match.
  const portraitOne = media.gallery.find((p) =>
    p.src.endsWith("baie-lavoar-galben.jpg"),
  )!;
  const portraitTwo = media.gallery.find((p) =>
    p.src.endsWith("baie-cabina-dus.jpg"),
  )!;

  return (
    <>
      <PageHero
        eyebrow={ui.about.eyebrow}
        title={ui.about.title}
        subtitle={ui.about.subtitle}
        image={gateShot}
        crumbs={[
          { label: ui.nav.home, href: href("home") },
          { label: ui.nav.about },
        ]}
      />

      <Section tone="light">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="space-y-6 text-lg leading-relaxed text-ink/70">
                {story.map((paragraph, i) => (
                  <p
                    key={i}
                    className={i === 0 ? "text-xl text-ink/85" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-10 border-l-2 border-amber pl-6 text-2xl font-bold tracking-tight text-ink">
                {ui.about.closing}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal direction="left" className="grid gap-4 sm:grid-cols-2">
              <Parallax className="aspect-2/3 rounded-2xl sm:mt-10" amount={6}>
                <div
                  aria-hidden
                  style={blurBackdrop(portraitOne.blurDataURL)}
                  className="absolute inset-0 bg-cover bg-center"
                />
                <Photo
                  src={portraitOne.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 25vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
              <Parallax className="aspect-2/3 rounded-2xl" amount={9}>
                <div
                  aria-hidden
                  style={blurBackdrop(portraitTwo.blurDataURL)}
                  className="absolute inset-0 bg-cover bg-center"
                />
                <Photo
                  src={portraitTwo.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 25vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Courtyard + access */}
      <Section tone="dark">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="display text-[clamp(1.75rem,4vw,2.75rem)]">
                {courtyard.title}
              </h2>
              <p className="mt-7 text-lg leading-relaxed text-bone/65">
                {courtyard.body}
              </p>
              <p className="mt-5 leading-relaxed text-bone/55">
                {courtyard.access}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal direction="left">
              <Parallax className="aspect-3/2 rounded-2xl" amount={7}>
                <div
                  aria-hidden
                  style={blurBackdrop(courtyardLounge.blurDataURL)}
                  className="absolute inset-0 bg-cover bg-center"
                />
                <Photo
                  src={courtyardLounge.src}
                  alt={courtyardLounge.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Neighbourhood */}
      <Section tone="soft">
        <div className="shell">
          <SectionHeading
            eyebrow={ui.city.eyebrow}
            title={ui.city.practicalTitle}
            action={
              <ButtonLink
                href={href("city")}
                variant="outline"
                icon="ArrowRight"
              >
                {ui.nav.city}
              </ButtonLink>
            }
          />
          <RevealGroup className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {practical.map((item) => (
              <RevealItem
                key={item.id}
                className="flex items-start gap-4 border-t border-bone/10 pt-5"
              >
                <Icon
                  name={item.icon}
                  className="mt-0.5 size-5 shrink-0 text-amber"
                />
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="mt-1 text-sm text-bone/45">
                    {item.value}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* House rules */}
      <Section tone="light">
        <div className="shell">
          <SectionHeading
            title={ui.about.rulesTitle}
            body={ui.about.rulesBody}
            tone="light"
          />
          <RevealGroup className="mt-12 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {houseRules.map((rule, i) => (
              <RevealItem
                key={i}
                className="flex items-start gap-4 border-t border-ink/10 pt-5"
              >
                <Icon
                  name={rule.icon}
                  className="mt-0.5 size-5 shrink-0 text-amber"
                />
                <p className="leading-relaxed text-ink/75">
                  {rule.text}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.1}>
            <p className="mt-10 flex items-start gap-3 rounded-2xl bg-ink/5 p-6 text-sm leading-relaxed text-ink/70">
              <Icon
                name="AlertCircle"
                className="mt-0.5 size-5 shrink-0 text-amber"
              />
              {rulesWarning}
            </p>
          </Reveal>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
