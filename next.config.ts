import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  // The settings index has no page of its own: send a typed or bookmarked URL straight to the first
  // tab, before anything renders, rather than showing the tabs with nothing under them first.
  async redirects() {
    return [{ source: "/w/:ws/settings", destination: "/w/:ws/settings/users", permanent: false }];
  },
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
