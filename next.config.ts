import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // The (de) route group is the root layout; this lets src/app/global-not-found.tsx
  // render a German 404 with the site header and footer.
  experimental: { globalNotFound: true },
};

export default config;
