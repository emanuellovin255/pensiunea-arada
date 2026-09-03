import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The project sits outside a git repo until it is pushed, so Turbopack has to
  // be told where the workspace root is or it walks up and finds the wrong
  // lockfile on the Desktop.
  turbopack: { root: process.cwd() },
  images: {
    // Served straight from `public/` rather than through Vercel's optimizer.
    // That optimizer answers `/_next/image` with 402 Payment Required on this
    // account — the transformation quota is spent — so every photograph on the
    // deployed site came back broken while the raw files beside them served
    // fine. Unoptimized is the honest trade here: the originals are already
    // sized for the page (20 files, 3 MB in total, the largest 473 KB) and
    // everything below the fold is lazy, whereas an optimizer that returns 402
    // is not a trade at all.
    //
    // The formats and widths below only apply through the optimizer, so they
    // are inert while this flag is set. They are kept so that turning image
    // optimization back on — a plan change on Vercel, or a build-time
    // pipeline — is a one-line revert.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [400, 640, 828, 1080, 1280, 1600, 1920, 2560],
  },
  // Explicit, though Next defaults to it: the HTML and the RSC payloads are
  // large enough that an origin without a compressing proxy in front should
  // still gzip them.
  compress: true,

  async headers() {
    // Vercel already sends HSTS; the rest are ours. They cost nothing here —
    // the site loads no third-party frames, scripts or plugins.
    return [
      {
        source: "/:path*",
        headers: [
          // Stops a browser from guessing a type other than the one we send.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // No one has a reason to frame this site.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Legacy, ignored by current browsers, but still audited for.
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // The site asks for none of these.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },

  async redirects() {
    // The old site was a single Elementor page, so there are no internal URLs
    // to preserve — only WordPress's own entry points and the two feed paths
    // search engines will still have on file.
    return [
      { source: "/index.php/:path*", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/cazare-arad", destination: "/camere", permanent: true },
      { source: "/galerie-foto", destination: "/galerie", permanent: true },
      { source: "/tarife", destination: "/camere", permanent: true },
      { source: "/rezervare", destination: "/rezervari", permanent: true },
    ];
  },
};

export default nextConfig;
