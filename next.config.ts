import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: "/models/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  // skills and achievements now live on the about page
  async redirects() {
    return [
      { source: "/skills", destination: "/about#skills", permanent: true },
      { source: "/achievements", destination: "/about#results", permanent: true },
    ];
  },
};

export default nextConfig;
