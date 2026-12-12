import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old About and Contact pages are now one section on the home page.
  async redirects() {
    return [
      { source: "/about", destination: "/#info", permanent: true },
      { source: "/contact", destination: "/#info", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
};

export default nextConfig;
