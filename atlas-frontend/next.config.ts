import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "logo.clearbit.com" },
      { protocol: "https", hostname: "cdn.brandfetch.io" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/submit/startup",
        destination: "/submit",
        permanent: false,
      },
      {
        source: "/submit/product",
        destination: "/submit",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
