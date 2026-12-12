import type { NextConfig } from "next";

// Staging vs live. Cloudflare Workers Builds sets WORKERS_CI_BRANCH at build time.
// The "staging" branch (and local dev) builds the full site; every other
// Cloudflare build, including main (nitolrozario.com), shows only the NVR intro
// and a "Work in progress" screen. Set NVR_WIP=1 or 0 to force either mode.
const branch = process.env.WORKERS_CI_BRANCH;
const wip =
  process.env.NVR_WIP !== undefined
    ? process.env.NVR_WIP === "1"
    : Boolean(branch) && branch !== "staging";

const nextConfig: NextConfig = {
  env: { NVR_WIP: wip ? "1" : "0" },
  async redirects() {
    if (wip) {
      return ["/work/:id", "/about", "/contact"].map((source) => ({
        source,
        destination: "/",
        permanent: false,
      }));
    }
    // The old About and Contact pages are now one section on the home page.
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
