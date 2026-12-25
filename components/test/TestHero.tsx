"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { FlipWords } from "@/components/ui/flip-words";
import { ArrowRight } from "lucide-react";
import "@/components/ui/discover-button.css";
import DataToChart from "@/components/ui/data-to-chart";

// Sized to its text instead of the full screen, so there is no gap under the
// name and About is already in view.
export default function TestHero() {
  const [wordStep, setWordStep] = useState(0);
  return (
    <section id="hero" className="t-hero">
      <div aria-hidden="true" className="t-hero-viz">
        <DataToChart step={wordStep} />
      </div>
      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
        <p className="eyebrow t-hero-eyebrow">
          <span className="dot-live" />
          Open to work · Boston, MA
        </p>
        <h1 className="display t-hero-title">
          {site.hero.line1} <br className="t-hero-break" />
          {site.hero.line2} <br className="t-hero-break" />
          <FlipWords
            words={site.hero.flipWords}
            onChange={() => setWordStep((n) => n + 1)}
            duration={2600}
            className="t-hero-flip"
          />
          {site.hero.ending}
        </h1>
        <p className="prose t-hero-sub">
          Hi, I&apos;m Burak. I studied economics and management, fell in love with data, and mastered it at Boston
          University. I also build AI tools on the side. Bring me your messiest problem.
        </p>
        <ul className="t-hero-degrees">
          <li>
            <span className="t-hero-degree">M.S. Business Analytics</span>
            <span>Boston University · High Honors</span>
          </li>
          <li>
            <span className="t-hero-degree">B.S. Economics &amp; Management</span>
            <span>Sabancı University · Analytics minor</span>
          </li>
        </ul>
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          {/* Plain anchors: they scroll without JavaScript, so a tap always lands. */}
          <a href="#work" className="obsidian-discover-button">
            <span className="obsidian-discover-button__fill" aria-hidden="true" />
            <span className="obsidian-discover-button__icon" aria-hidden="true">
              <ArrowRight size={22} strokeWidth={2.25} />
            </span>
            <span className="obsidian-discover-button__text">See the work</span>
          </a>
          <a href="#about" className="btn-pill" style={{ paddingInline: "1.2rem" }}>
            About me <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <style>{`
        .t-hero { position: relative; overflow: hidden; padding-block: 6rem 3.5rem; }
        .t-hero-eyebrow { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; color: var(--support); }
        .t-hero-title { font-size: clamp(2.75rem, 6.2vw, 5.5rem); font-weight: 800; line-height: 0.95; letter-spacing: -0.035em; margin-bottom: 1.25rem; }
        .t-hero-flip { color: var(--accent); }
        .t-hero-sub { font-size: clamp(1.125rem, 1.8vw, 1.375rem); line-height: 1.5; color: var(--paper-dim); max-width: 540px; margin-bottom: 1.1rem; }
        .t-hero-degrees { list-style: none; margin: 0 0 2rem; padding: 0; display: grid; gap: 0.9rem; max-width: 540px; }
        .t-hero-degrees li { display: grid; gap: 0.1rem; font-size: 0.9375rem; line-height: 1.45; color: var(--paper-dim); }
        .t-hero-degree { font-family: var(--font-display), sans-serif; font-size: 1.0625rem; font-weight: 600; letter-spacing: -0.01em; color: var(--paper); }
        .t-hero-viz { position: absolute; width: 80vw; height: 80vw; right: -8vw; top: 1rem; opacity: 0.18; }
        .t-hero-break { display: none; }
        @media (min-width: 640px) { .t-hero-degrees { grid-template-columns: auto auto; justify-content: start; gap: 2.25rem; max-width: none; } }
        @media (min-width: 900px) {
          .t-hero { padding-block: 9rem 6rem; }
          .t-hero-viz { width: min(38vw, 520px); height: min(38vw, 520px); right: 5vw; top: 50%; translate: 0 -46%; opacity: 1; }
          .t-hero-break { display: inline; }
        }
        /* Short laptop screens: keep the buttons clear of the bottom bar. */
        @media (min-width: 900px) and (max-height: 860px) {
          .t-hero { padding-block: 6.25rem 6rem; }
          .t-hero-sub { margin-bottom: 0.9rem; }
          .t-hero-degrees { margin-bottom: 1.4rem; }
        }
      `}</style>
    </section>
  );
}
