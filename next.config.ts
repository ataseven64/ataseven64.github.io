import type { NextConfig } from "next";

// Static export for GitHub Pages: `npm run build` writes the whole site to
// out/ as plain HTML, CSS, JS and images. GitHub Pages has no server, so
// next/image can't resize on the fly; photos in public/ are pre-sized instead.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
