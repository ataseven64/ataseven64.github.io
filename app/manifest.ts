import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Web app manifest (/manifest.webmanifest): name, icons and colors browsers
// and phones use when someone saves or shares the site.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${site.role}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#0E1517",
    theme_color: "#0E1517",
    lang: "en-US",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
