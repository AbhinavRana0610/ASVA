import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.1.25"],
  cacheComponents: true,
  partialPrefetching: true,
  // Both vacuum models now share one page; send the old per-model URLs there.
  async redirects() {
    return ["vacuum-tank-12", "vacuum-tank-10-5"].map((slug) => ({
      source: `/products/${slug}`,
      destination: `/products/vacuum-cleaners#${slug}`,
      permanent: true,
    }));
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
