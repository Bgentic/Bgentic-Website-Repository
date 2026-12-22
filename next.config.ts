import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // "Clients" became "Case Studies" (2026-12-22). A permanent (308) redirect keeps old links and search results working;
  // the browser keeps any #client-<slug> on the way.
  async redirects() {
    return [{ source: "/clients", destination: "/case-studies", permanent: true }];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
