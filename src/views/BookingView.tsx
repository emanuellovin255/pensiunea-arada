import { Suspense } from "react";
import { href } from "@/lib/routes";

import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { BookingForm } from "@/components/booking/BookingForm";
import { ui } from "@/content/ui";

export function BookingView() {

  return (
    <>
      <PageHero
        eyebrow={ui.booking.eyebrow}
        title={ui.booking.title}
        subtitle={ui.booking.subtitle}
        crumbs={[
          { label: ui.nav.home, href: href("home") },
          { label: ui.nav.booking },
        ]}
      />

      <Section tone="dark" className="pt-0 md:pt-0">
        <div className="shell">
          <Suspense
            fallback={
              <p className="py-20 text-center text-sm text-bone/40">
                {ui.common.loading}
              </p>
            }
          >
            <BookingForm />
          </Suspense>
        </div>
      </Section>
    </>
  );
}
