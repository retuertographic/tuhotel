import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=true builds plain HTML files into out/ for GitHub Pages
 * (no image optimiser or redirects on that host). NEXT_PUBLIC_BASE_PATH is the
 * sub-folder the site is served from, e.g. "/tuhotel" on <user>.github.io/tuhotel;
 * leave it empty on a custom domain.
 */
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const sectionRedirects = [
  { source: "/servicios", destination: "/servicios/principales", permanent: false },
  { source: "/nosotros", destination: "/nosotros/10-razones", permanent: false },
  { source: "/saber-mas", destination: "/saber-mas/faq", permanent: false },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  basePath,
  ...(staticExport
    ? {
        output: "export",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        output: "standalone",
        images: {
          formats: ["image/avif", "image/webp"],
          minimumCacheTTL: 60 * 60 * 24 * 30,
        },
        async redirects() {
          return sectionRedirects;
        },
      }),
};

export default nextConfig;
