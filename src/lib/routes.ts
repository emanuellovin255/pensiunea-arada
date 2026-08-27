/**
 * Every page's slug, defined in one place. A single catch-all route resolves
 * these, so adding a page means adding a line here and a case in the switch.
 */
export const pages = {
  home: "",
  about: "despre-noi",
  units: "camere",
  amenities: "facilitati",
  gallery: "galerie",
  city: "arad",
  booking: "rezervari",
  contact: "contact",
  faq: "intrebari-frecvente",
  terms: "termeni-si-conditii",
  privacy: "politica-de-confidentialitate",
  cookies: "politica-cookies",
} as const satisfies Record<string, string>;

export type PageKey = keyof typeof pages;

/** Build an href for a page, e.g. href("units") -> "/camere" */
export function href(page: PageKey): string {
  const slug = pages[page];
  return slug ? `/${slug}` : "/";
}

/** Reverse lookup: which page does this slug segment belong to? */
export function pageFromSlug(segments: string[]): PageKey | null {
  const joined = segments.join("/");
  for (const key of Object.keys(pages) as PageKey[]) {
    if (pages[key] === joined) return key;
  }
  return null;
}

/** All static paths for generateStaticParams on the catch-all route. */
export function allPagePaths(): string[][] {
  return (Object.keys(pages) as PageKey[])
    .filter((key) => key !== "home")
    .map((key) => [pages[key]]);
}
