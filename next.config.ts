import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Pages named `.dev.tsx` exist only in `npm run dev`, never on the live site.
  pageExtensions: [
    "tsx",
    "ts",
    ...(process.env.NODE_ENV === "development" ? ["dev.tsx"] : []),
  ],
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
