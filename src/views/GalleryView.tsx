import { href } from "@/lib/routes";
import { galleryItems } from "@/data/gallery";

import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { ui } from "@/content/ui";

export function GalleryView() {

  return (
    <>
      <PageHero
        eyebrow={ui.gallery.eyebrow}
        title={ui.gallery.title}
        subtitle={ui.gallery.subtitle}
        crumbs={[
          { label: ui.nav.home, href: href("home") },
          { label: ui.nav.gallery },
        ]}
      />

      <Section tone="dark" className="pt-0 md:pt-0">
        <div className="shell">
          <MasonryGallery items={galleryItems} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
