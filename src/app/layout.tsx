import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

import { siteConfig } from "@/config/site";
import { lodgingJsonLd, absoluteUrl } from "@/lib/seo";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  themeColor: "#16171a",
  colorScheme: "dark",
};

const title = "Pensiunea Arada — Cazare Arad, camere hoteliere la preț de pensiune";
const description =
  "Pensiune de 3 stele pe DN 7, la intrarea în Arad dinspre Deva și București. Șase camere cu aer condiționat și baie proprie, parcare iluminată în curte, mic dejun. De la 170 lei pe noapte.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s — ${siteConfig.name}` },
  description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName }],
  keywords: [
    "cazare Arad",
    "pensiune Arad",
    "cazare DN 7 Arad",
    "pensiune 3 stele Arad",
    "cazare intrare Arad dinspre Deva",
    "Pensiunea Arada",
  ],
  alternates: { canonical: absoluteUrl() },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: absoluteUrl(),
    title,
    description,
    locale: "ro_RO",
    images: [
      {
        url: "/media/gallery/exterior-curte-usi-colorate.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={figtree.variable} suppressHydrationWarning>
      <body className="min-h-dvh bg-ink text-bone antialiased">
        {/* Arms the scroll reveals, before the first paint so nothing flashes
            in and back out. Everything they hide stays hidden only for as long
            as this class is on the document — if the script never runs, the
            page renders with its photographs plainly visible instead. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd()) }}
        />
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-amber focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Sari la conținut
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
