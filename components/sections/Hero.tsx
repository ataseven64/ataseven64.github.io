"use client";

import { site } from "@/content/site";
import { motion } from "motion/react";
import { useState } from "react";
import { FlipWords } from "@/components/ui/flip-words";
import { DiscoverButton } from "@/components/ui/discover-button";
import DataToChart from "@/components/ui/data-to-chart";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  // Goes up by one each time the headline's rotating word changes; the
  // dots on the right re-form into a new chart at the same moment.
  const [wordStep, setWordStep] = useState(0);
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Messy dots that snap into a clean chart, in step with the headline */}
      <div aria-hidden="true" className="hero-viz" style={{ position: "absolute", zIndex: 0 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease }}
          style={{ position: "absolute", inset: 0 }}
        >
          <DataToChart step={wordStep} />
        </motion.div>
      </div>

      {/* Phones only: darkening so the text stays readable over the faint chart */}
      <div
        aria-hidden="true"
        className="hero-scrim"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          background:
            "linear-gradient(90deg, var(--ground) 0%, color-mix(in srgb, var(--ground) 90%, transparent) 38%, color-mix(in srgb, var(--ground) 10%, transparent) 70%, color-mix(in srgb, var(--ground) 0%, transparent) 100%)",
        }}
      />

      <div
        className="wrap"
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: "8.5rem",
          paddingBottom: "6rem",
        }}
      >
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "2rem",
            color: "var(--support)",
            fontSize: "clamp(0.875rem, 1.1vw, 1rem)",
          }}
        >
          <span className="dot-live" />
          {site.hero.eyebrow}
        </motion.p>

        <motion.h1
          className="display"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease }}
          style={{
            fontSize: "clamp(2.75rem, 6.2vw, 5.75rem)",
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.035em",
            color: "var(--paper)",
            marginBottom: "2rem",
          }}
        >
          {site.hero.line1} <br className="hero-break" />
          {site.hero.line2} <br className="hero-break" />
          <FlipWords
            words={site.hero.flipWords}
            onChange={() => setWordStep((n) => n + 1)}
            duration={2600}
            className="hero-flip"
          />
          {/^[\w(]/.test(site.hero.ending) ? " " : ""}
          {site.hero.ending}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="prose"
          style={{
            fontSize: "clamp(1.125rem, 1.8vw, 1.4rem)",
            lineHeight: 1.5,
            color: "var(--paper-dim)",
            maxWidth: "580px",
            marginBottom: "2.75rem",
          }}
        >
          {site.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75, ease: "easeOut" }}
          style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", alignItems: "center" }}
        >
          <DiscoverButton label={site.hero.primaryButton} href="/#work" />
          {/* Opens the PDF when one is set; otherwise jumps to the résumé section. */}
          <a
            href={site.resume || "/#resume"}
            {...(site.resume ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn-pill"
          >
            Résumé <span aria-hidden="true">{site.resume ? "↗︎" : "↓"}</span>
          </a>
        </motion.div>
      </div>

      <style>{`
        /* Phone: faint, fully on screen behind the text. Desktop overrides below. */
        .hero-viz { width: 92vw; height: 92vw; right: 4vw; top: 4vh; opacity: 0.22; }
        .hero-flip { color: var(--accent); }
        .hero-break { display: none; }
        @media (min-width: 900px) {
          .hero-viz { width: min(42vw, 600px); height: min(42vw, 600px); right: 3vw; top: 50%; translate: 0 -50%; opacity: 1; }
          .hero-break { display: inline; }
          /* Desktop: the chart sits beside the text, so no darkening layer is needed. */
          .hero-scrim { display: none; }
        }
      `}</style>
    </section>
  );
}
