import type { MetadataRoute } from "next";
import { pages, type PageKey } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

const priorities: Record<PageKey, number> = {
  home: 1,
  units: 0.9,
  booking: 0.9,
  gallery: 0.8,
  about: 0.7,
  amenities: 0.7,
  city: 0.7,
  contact: 0.7,
  faq: 0.6,
  terms: 0.2,
  privacy: 0.2,
  cookies: 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return (Object.keys(pages) as PageKey[]).map((key) => ({
    url: absoluteUrl(pages[key] ? [pages[key]] : []),
    lastModified,
    changeFrequency: key === "home" ? "weekly" : "monthly",
    priority: priorities[key],
  }));
}
