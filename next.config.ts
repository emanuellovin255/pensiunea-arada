import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The project sits outside a git repo until it is pushed, so Turbopack has to
  // be told where the workspace root is or it walks up and finds the wrong
  // lockfile on the Desktop.
  turbopack: { root: process.cwd() },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [400, 640, 828, 1080, 1280, 1600, 1920, 2560],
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
