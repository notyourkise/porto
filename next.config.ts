import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: hasil build ada di folder `out`, cukup disajikan Nginx.
  output: "export",
  trailingSlash: true,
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
