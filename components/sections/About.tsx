"use client";

import { site } from "@/content/site";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: "2.5rem" }}>
            About
          </p>
        </Reveal>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3.5rem",
            alignItems: "start",
          }}
        >
          {/* Photo + pull-quote */}
          <div>
            <Reveal delay={0.05}>
              <figure style={{ margin: 0, maxWidth: "380px" }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 5",
                    border: "1px solid var(--rule-strong)",
                    overflow: "hidden",
                    backgroundColor: "var(--ground-2)",
                  }}
                >
                  {/* Plot-corner tick */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      width: 14,
                      height: 14,
                      borderTop: "1px solid var(--accent)",
                      borderLeft: "1px solid var(--accent)",
                      zIndex: 2,
                    }}
                  />
                  {site.headshot ? (
                    <Image
                      src={site.headshot}
                      alt={site.name}
                      fill
                      style={{
                        objectFit: "cover",
                        objectPosition: "center top",
                        filter: "saturate(0.92) contrast(1.02)",
                      }}
                      sizes="(max-width: 900px) 80vw, 380px"
                      priority
                    />
                  ) : (
                    <div
                      aria-label={site.name}
                      className="display"
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "grid",
                        placeItems: "center",
                        fontSize: "clamp(4rem, 9vw, 7rem)",
                        fontWeight: 800,
                        letterSpacing: "-0.04em",
                        color: "var(--accent)",
                        background: "radial-gradient(circle at 30% 20%, var(--ground-3), var(--ground-2) 70%)",
                      }}
                    >
                      {site.name.split(" ").map((w) => w[0]).join("")}
                    </div>
                  )}
                </div>
                <figcaption
                  className="eyebrow"
                  style={{ marginTop: "0.75rem", letterSpacing: "0.12em" }}
                >
                  {site.about.photoCaption}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)",
                  fontWeight: 600,
                  lineHeight: 1.12,
                  letterSpacing: "-0.02em",
                  color: "var(--paper)",
                  maxWidth: "380px",
                  marginTop: "2.25rem",
                }}
              >
                {site.about.quote}{" "}
                <span style={{ color: "var(--accent)" }}>{site.about.quoteHighlight}</span>
              </h2>
            </Reveal>
          </div>

          {/* Prose */}
          <div style={{ maxWidth: "620px" }}>
            {site.about.paragraphs.map((p, i, all) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <p className="prose" style={{ marginBottom: i < all.length - 1 ? "1.5rem" : 0, fontSize: "1.1875rem" }}>
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.25}>
              <div
                style={{
                  marginTop: "2.25rem",
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                }}
              >
                {site.about.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 900px) {
          .about-grid { grid-template-columns: 5fr 7fr !important; gap: 5rem !important; }
        }
      `}</style>
    </section>
  );
}
