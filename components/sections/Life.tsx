"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

// "Off the clock": a photo mosaic of friends and life outside work.
// Content (photos, captions, titles) lives in content/site.ts → site.life.
export default function Life() {
  const { eyebrow, title, intro, photos } = site.life;
  if (!photos.length) return null;

  return (
    <section id="life" className="section">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                {eyebrow}
              </p>
              <h2
                className="display"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", fontWeight: 700, lineHeight: 1.0, maxWidth: "620px" }}
              >
                {title}
              </h2>
            </div>
            <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: "380px", fontSize: "1rem" }}>
              {intro}
            </p>
          </div>
        </Reveal>

        <div className="life-mosaic">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={0.05 + i * 0.07} className={`life-tile life-${p.size}`}>
              <figure className="life-figure">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={p.size === "wide" ? "(max-width: 900px) 100vw, 800px" : "(max-width: 900px) 100vw, 400px"}
                  style={{ objectFit: "cover", objectPosition: p.focus }}
                />
                <figcaption className="life-caption">
                  <span className="display" style={{ fontSize: "1.3125rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
                    {p.title}
                  </span>
                  {p.note && (
                    <span className="mono" style={{ fontSize: "0.875rem", color: "var(--paper-dim)", letterSpacing: "0.04em" }}>
                      {p.note}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        /* Phone: one photo per row at its own shape, so nothing is cropped. */
        .life-mosaic { display: grid; grid-template-columns: 1fr; gap: clamp(0.75rem, 2vw, 1.25rem); }
        .life-tile { min-width: 0; }
        .life-wide { aspect-ratio: 4 / 3; }
        .life-narrow { aspect-ratio: 3 / 4; }
        .life-figure {
          position: relative;
          margin: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 18px;
          border: 1px solid var(--rule-strong);
          background: var(--ground-2);
        }
        .life-figure img { transition: scale 600ms var(--ease-out); }
        .life-figure:hover img { scale: 1.04; }
        .life-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          padding: 2.5rem 1.1rem 1rem;
          background: linear-gradient(to top, color-mix(in srgb, var(--ground) 88%, transparent), transparent);
          color: var(--paper);
        }
        /* Phone: the caption sits under the photo, so it never covers a face. */
        @media (max-width: 899px) {
          .life-tile { aspect-ratio: auto; }
          .life-figure { height: auto; }
          .life-figure img { position: relative !important; height: auto !important; }
          .life-wide img { aspect-ratio: 4 / 3; }
          .life-narrow img { aspect-ratio: 3 / 4; }
          .life-caption { position: static; padding: 0.85rem 1.1rem 1rem; background: none; }
        }
        /* Phone: one row to swipe. Same height, own shape, so nothing is cropped. */
        @media (max-width: 639px) {
          .life-mosaic {
            display: flex; align-items: flex-start; overflow-x: auto; scroll-snap-type: x proximity;
            --side: max(1.25rem, 5vw); margin-inline: calc(-1 * var(--side)); padding-inline: var(--side); scroll-padding-inline: var(--side); scrollbar-width: none;
          }
          .life-mosaic::-webkit-scrollbar { display: none; }
          /* Photos waiting off to the side should not fade in while swiping. */
          .life-tile { flex: none; scroll-snap-align: start; opacity: 1 !important; transform: none !important; }
          .life-wide { width: 20rem; }
          .life-narrow { width: 11.25rem; }
          .life-caption { padding-inline: 0.9rem; }
        }
        /* Desktop: rows of [wide + narrow], alternating sides. The portrait
           photo keeps its full 3:4 shape; the landscape one stretches to match. */
        @media (min-width: 900px) {
          .life-mosaic { grid-template-columns: repeat(3, 1fr); }
          .life-wide { grid-column: span 2; }
          .life-wide { aspect-ratio: auto; }
        }
      `}</style>
    </section>
  );
}
