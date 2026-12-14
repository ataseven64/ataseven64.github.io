import { site } from "@/content/site";
import type { MetadataRoute } from "next";

// Generated once at build time (the site is a static export for GitHub Pages).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  return [
    { url: `${base}/`, lastModified: new Date(), priority: 1.0 },
    ...["seom", "job-agent", "fairgame", "chart-champ", "eda-framework"].map((slug) => ({
      url: `${base}/work/${slug}/`,
      lastModified: new Date(),
      priority: 0.9,
    })),
  ];
}
