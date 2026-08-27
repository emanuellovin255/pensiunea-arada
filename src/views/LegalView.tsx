import { href, type PageKey } from "@/lib/routes";
import { legalDocs, type LegalKey } from "@/data/legal";

import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ui } from "@/content/ui";

export function LegalView({ doc }: { doc: LegalKey }) {
  const content = legalDocs[doc];
  const title = ui.nav[doc as PageKey & LegalKey];

  const updated = new Intl.DateTimeFormat("ro-RO", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(content.updated));

  return (
    <>
      <PageHero
        title={title}
        subtitle={content.intro}
        crumbs={[
          { label: ui.nav.home, href: href("home") },
          { label: title },
        ]}
      />

      <Section tone="dark" className="pt-0 md:pt-0">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wide text-bone/35 uppercase">
              Ultima actualizare:{" "}
              {updated}
            </p>

            <div className="mt-12 space-y-12">
              {content.sections.map((section, i) => (
                <Reveal key={i} delay={i * 0.03}>
                  <h2 className="text-xl font-bold tracking-tight md:text-2xl">
                    <span className="mr-3 text-amber tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </h2>
                  <div className="mt-5 space-y-4 leading-relaxed text-bone/65">
                    {section.body.map((paragraph, j) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
