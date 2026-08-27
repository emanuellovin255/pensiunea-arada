import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { pages, type PageKey } from "@/lib/routes";
import { units, priceFrom, priceTo } from "@/data/units";
import { faq } from "@/data/faq";
import { amenities } from "@/data/amenities";

const BASE = siteConfig.url;

const OG_IMAGE = "/media/gallery/exterior-curte-usi-colorate.jpg";

/** Absolute URL for a set of path segments. */
export function absoluteUrl(segments: string[] = []) {
  const path = segments.filter(Boolean).join("/");
  return path ? `${BASE}/${path}` : BASE;
}

export function buildMetadata({
  title,
  description,
  segments,
  image,
}: {
  title: string;
  description: string;
  segments: string[];
  image?: string;
}): Metadata {
  const url = absoluteUrl(segments);
  const ogImage = image ?? OG_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title,
      description,
      locale: "ro_RO",
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/** Convenience for pages that map 1:1 onto the route table. */
export function pageSegments(page: PageKey) {
  return pages[page] ? [pages[page]] : [];
}

/* ---------------------------------- JSON-LD --------------------------------- */

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: siteConfig.address.street,
  addressLocality: siteConfig.address.city,
  addressRegion: siteConfig.address.county,
  postalCode: siteConfig.address.postalCode,
  addressCountry: siteConfig.address.country,
};

/** The amenities worth declaring to search engines, by id. */
const FEATURED_AMENITIES = [
  "wifi",
  "parking",
  "ac",
  "tv",
  "breakfast-room",
  "ramp",
  "garden",
  "terrace",
  "pets",
];

export function lodgingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${BASE}/#lodging`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: BASE,
    telephone: siteConfig.phones.map((p) => p.raw),
    email: siteConfig.email,
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.lat,
      longitude: siteConfig.geo.lng,
    },
    image: [
      `${BASE}${OG_IMAGE}`,
      `${BASE}/media/gallery/camera-pat-perdele-verzi.jpg`,
      `${BASE}/media/gallery/baie-lavoar-galben-2.jpg`,
    ],
    starRating: { "@type": "Rating", ratingValue: siteConfig.stars },
    priceRange: `${priceFrom}–${priceTo} RON`,
    currenciesAccepted: "RON",
    paymentAccepted: "Cash, Visa, MasterCard, Maestro",
    checkinTime: siteConfig.checkIn,
    checkoutTime: siteConfig.checkOut,
    petsAllowed: true,
    smokingAllowed: false,
    numberOfRooms: siteConfig.rooms,
    sameAs: [siteConfig.social.facebook, siteConfig.booking.url],
    amenityFeature: amenities
      .filter((a) => FEATURED_AMENITIES.includes(a.id))
      .map((a) => ({
        "@type": "LocationFeatureSpecification",
        name: a.label,
        value: true,
      })),
    makesOffer: units.map((unit) => ({
      "@type": "Offer",
      name: `${unit.kind} ${unit.name}`,
      price: unit.pricePerNight,
      priceCurrency: "RON",
      availability: "https://schema.org/InStock",
    })),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbJsonLd(
  trail: { name: string; segments: string[] }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.segments),
    })),
  };
}
