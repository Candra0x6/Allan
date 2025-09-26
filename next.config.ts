import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
    ],
    // Keep domains for compatibility with different Next.js versions
    domains: ["via.placeholder.com"],
  },
};

export default nextConfig;
