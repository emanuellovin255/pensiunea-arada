import { href } from "@/lib/routes";
import { attractions, practical } from "@/data/city-guide";
import { courtyardNight } from "@/data/gallery";

import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { ui } from "@/content/ui";

export function CityView() {
  const groups = [
    { id: "oras", label: "În Arad" },
    { id: "imprejurimi", label: "Pe DN 7 și în împrejurimi" },
  ] as const;

  return (
    <>
      <PageHero
        eyebrow={ui.city.eyebrow}
        title={ui.city.title}
        subtitle={ui.city.subtitle}
        image={courtyardNight}
        crumbs={[
          { label: ui.nav.home, href: href("home") },
          { label: ui.nav.city },
        ]}
      />

      {groups.map((group, index) => {
        const items = attractions.filter((a) => a.category === group.id);
        if (items.length === 0) return null;
        return (
          <Section key={group.id} tone={index % 2 === 0 ? "dark" : "soft"}>
            <div className="shell">
              <SectionHeading title={group.label} />
              <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2">
                {items.map((attraction) => (
                  <RevealItem
                    key={attraction.id}
                    className="rounded-2xl bg-ink-soft p-7 ring-1 ring-bone/8"
                  >
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-amber uppercase">
                      <Icon name="MapPin" className="size-3.5" />
                      {attraction.drive}
                    </p>
                    <h3 className="mt-4 text-xl font-bold tracking-tight">
                      {attraction.name}
                    </h3>
                    <p className="mt-3 leading-relaxed text-bone/60">
                      {attraction.blurb}
                    </p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </Section>
        );
      })}

      <Section tone="light">
        <div className="shell">
          <SectionHeading title={ui.city.practicalTitle} tone="light" />
          <RevealGroup className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {practical.map((item) => (
              <RevealItem
                key={item.id}
                className="flex items-start gap-4 border-t border-ink/10 pt-5"
              >
                <Icon
                  name={item.icon}
                  className="mt-0.5 size-5 shrink-0 text-amber"
                />
                <div>
                  <p className="font-medium text-ink">{item.label}</p>
                  <p className="mt-1 text-sm text-ink/50">
                    {item.value}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
