import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // skills and achievements now live on the about page
  async redirects() {
    return [
      { source: "/skills", destination: "/about#skills", permanent: true },
      { source: "/achievements", destination: "/about#results", permanent: true },
    ];
  },
};

export default nextConfig;
