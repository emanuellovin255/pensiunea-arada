import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ui } from "@/content/ui";
import { pages, pageFromSlug, allPagePaths } from "@/lib/routes";
import { pageMeta } from "@/lib/page-meta";
import {
  buildMetadata,
  pageSegments,
  faqJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo";

import { AboutView } from "@/views/AboutView";
import { UnitsView } from "@/views/UnitsView";
import { AmenitiesView } from "@/views/AmenitiesView";
import { GalleryView } from "@/views/GalleryView";
import { CityView } from "@/views/CityView";
import { BookingView } from "@/views/BookingView";
import { ContactView } from "@/views/ContactView";
import { FaqView } from "@/views/FaqView";
import { LegalView } from "@/views/LegalView";

type Params = { slug: string[] };

export function generateStaticParams() {
  return allPagePaths().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pageFromSlug(slug);
  if (!page) return {};

  const meta = pageMeta[page];
  return buildMetadata({
    title: meta.title,
    description: meta.description,
    segments: pageSegments(page),
  });
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const page = pageFromSlug(slug);
  if (!page) notFound();

  const crumbs = (
    <JsonLd
      data={breadcrumbJsonLd([
        { name: ui.nav.home, segments: [] },
        // The nav label, not the search title — a breadcrumb reads as a
        // place in the site, and the titles are written for result snippets.
        { name: ui.nav[page], segments: [pages[page]] },
      ])}
    />
  );

  switch (page) {
    case "about":
      return (
        <>
          {crumbs}
          <AboutView />
        </>
      );
    case "units":
      return (
        <>
          {crumbs}
          <UnitsView />
        </>
      );
    case "amenities":
      return (
        <>
          {crumbs}
          <AmenitiesView />
        </>
      );
    case "gallery":
      return (
        <>
          {crumbs}
          <GalleryView />
        </>
      );
    case "city":
      return (
        <>
          {crumbs}
          <CityView />
        </>
      );
    case "booking":
      return (
        <>
          {crumbs}
          <BookingView />
        </>
      );
    case "contact":
      return (
        <>
          {crumbs}
          <ContactView />
        </>
      );
    case "faq":
      return (
        <>
          {crumbs}
          <JsonLd data={faqJsonLd()} />
          <FaqView />
        </>
      );
    case "terms":
      return (
        <>
          {crumbs}
          <LegalView doc="terms" />
        </>
      );
    case "privacy":
      return (
        <>
          {crumbs}
          <LegalView doc="privacy" />
        </>
      );
    case "cookies":
      return (
        <>
          {crumbs}
          <LegalView doc="cookies" />
        </>
      );
    default:
      notFound();
  }
}

function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
