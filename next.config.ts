import type { NextConfig } from "next";

// On GitHub Pages the site lives under a project path (/the-takeover). The deploy
// workflow sets PAGES_BASE_PATH; local dev stays at the root.
const basePath = process.env.PAGES_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (see .github/workflows/deploy-pages.yml).
  // Note: PPR flags (cacheComponents / partialPrefetching) are not supported in export mode.
  output: "export",
  ...(basePath ? { basePath } : {}),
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
