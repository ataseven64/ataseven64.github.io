import { site } from "@/content/site";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Generated once at build time (the site is a static export for GitHub Pages).
export const dynamic = "force-static";

export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Mirrors the hero: same headline, type and orb. The orb is a pre-rendered
// PNG because the OG renderer can't draw conic gradients, masks or blur.
export default async function OGImage() {
  const [display, mono, orb] = await Promise.all([
    readFile(join(process.cwd(), "assets/BricolageGrotesque-ExtraBold-SemiCondensed.ttf")),
    readFile(join(process.cwd(), "assets/IBMPlexMono-Medium.ttf")),
    readFile(join(process.cwd(), "assets/og-orb.png")),
  ]);
  const orbSrc = `data:image/png;base64,${orb.toString("base64")}`;

  const line = { display: "flex", fontSize: 86, lineHeight: 0.95, letterSpacing: -3, color: "#EEF4F2" } as const;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0E1517",
          fontFamily: "Bricolage",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={orbSrc} width={620} height={620} style={{ position: "absolute", right: -150, top: 5 }} alt="" />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(90deg, #0E1517 0%, rgba(14,21,23,0.92) 45%, rgba(14,21,23,0.1) 75%, rgba(14,21,23,0) 100%)",
          }}
        />

        <div style={{ position: "absolute", left: 80, top: 72, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "Plex Mono",
              fontSize: 17,
              letterSpacing: 2.7,
              color: "#FBBF24",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 10, backgroundColor: "#5EEAD4" }} />
            BOSTON, MA · MSBA, BOSTON UNIVERSITY · OPEN TO WORK
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 40 }}>
            <div style={line}>{site.hero.line1}</div>
            <div style={line}>{site.hero.line2}</div>
            <div style={line}>
              <span style={{ color: "#5EEAD4" }}>{site.hero.flipWords[0]}</span>
              <span>{site.hero.ending}</span>
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", left: 80, bottom: 64, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: -0.6, color: "#EEF4F2" }}>{site.name}</div>
          <div style={{ display: "flex", fontFamily: "Plex Mono", fontSize: 16, letterSpacing: 2.2, color: "#7E928E" }}>
            · {site.role.toUpperCase()}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, style: "normal", weight: 800 },
        { name: "Plex Mono", data: mono, style: "normal", weight: 500 },
      ],
    }
  );
}
