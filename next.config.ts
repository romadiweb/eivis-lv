import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the original assets directly: hosted image optimization can be
  // unavailable when the provider's image allowance is exhausted.
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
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
