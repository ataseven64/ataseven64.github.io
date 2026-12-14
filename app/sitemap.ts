import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Generated once at build time (the site is a static export for GitHub Pages).
export const dynamic = "force-static";

const projects = ["seom", "job-agent", "fairgame", "chart-champ", "eda-framework"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();
  return [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
      // Image sitemap: lets your photo and the share image appear in Google Images.
      images: [`${base}${site.headshot}`, `${base}/og.png`],
    },
    ...projects.map((slug) => ({
      url: `${base}/work/${slug}/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
