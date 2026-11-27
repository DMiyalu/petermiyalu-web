import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Masque la bulle « N » de Next.js en développement (les erreurs restent affichées).
  devIndicators: false,
  experimental: {
    agentFeedback: true,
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
