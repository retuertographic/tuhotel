import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return [
      { source: "/servicios", destination: "/servicios/principales", permanent: false },
      { source: "/nosotros", destination: "/nosotros/10-razones", permanent: false },
      { source: "/saber-mas", destination: "/saber-mas/faq", permanent: false },
    ];
  },
};

export default nextConfig;
