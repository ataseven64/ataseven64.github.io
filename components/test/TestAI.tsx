"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";
import { tools } from "./tool-logos";

// Three working rules, each backed by the project that shows it.
const rules = [
  {
    title: "Give it facts, not just instructions.",
    text: "Good context beats clever wording. My Job Agent checks every document it writes against one fact file, so nothing is invented.",
    href: "/work/job-agent",
    project: "Job Agent",
  },
  {
    title: "Test it like software.",
    text: "One good answer proves nothing. I ran SEOM on a 100-site benchmark, and repeat runs gave the same score 10 times out of 10.",
    href: "/work/seom",
    project: "SEOM",
  },
  {
    title: "Keep a human on the big decisions.",
    text: "In EDA Framework, Claude proposes each change to your data and explains why. Nothing happens until you say yes.",
    href: "/work/eda-framework",
    project: "EDA Framework",
  },
];

export default function TestAI() {
  return (
    <section id="ai" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="display t-ai-title">
            I&apos;ve used AI <span style={{ color: "var(--accent)" }}>every day for two years.</span>
          </h2>
          <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: 620 }}>
            The models kept changing, so I kept learning: how they work, how to prompt them, and how to build pipelines I can rely on.
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <ul className="t-tools" aria-label="Tools I use">
            {tools.map((t) => (
              <li key={t.name}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
                  <path d={t.path} />
                </svg>
                {t.name}
              </li>
            ))}
          </ul>
          <p className="t-tools-note">Tools I use. Logos belong to their owners, and none of these companies endorse this site.</p>
        </Reveal>
        <p className="prose" style={{ marginTop: "2.5rem" }}>Three rules stuck:</p>
        <ol className="t-ai-rules">
          {rules.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.07} className="t-ai-rule">
              <h3 className="display t-ai-rule-title">{r.title}</h3>
              <p className="prose" style={{ fontSize: "1.0625rem", lineHeight: 1.6, color: "var(--paper-dim)" }}>{r.text}</p>
              <Link href={r.href} className="t-ai-link">
                See it in {r.project} <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
      <style>{`
        .t-ai-title { font-size: clamp(2rem, 4.5vw, 3.25rem); font-weight: 700; line-height: 1.02; margin-bottom: 1rem; max-width: 760px; }
        .t-tools { list-style: none; margin: 2.25rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.25rem 1rem; }
        .t-tools li { display: flex; align-items: center; gap: 0.7rem; font-family: var(--font-display), sans-serif; font-size: 1.125rem; font-weight: 600; color: var(--paper); }
        .t-tools svg { flex: none; }
        .t-tools-note { margin-top: 1.25rem; font-size: 0.875rem; color: var(--paper-faint); }
        @media (min-width: 640px) { .t-tools { display: flex; flex-wrap: wrap; gap: 1.25rem 2.25rem; } }
        .t-ai-rules { list-style: none; margin: 1.25rem 0 0; padding: 0; display: grid; gap: 2rem; }
        .t-ai-rule { display: flex; flex-direction: column; border-top: 1px solid var(--rule-strong); padding-top: 1.5rem; }
        .t-ai-rule-title { font-size: 1.4rem; font-weight: 700; line-height: 1.15; letter-spacing: -0.015em; margin-bottom: 0.6rem; }
        .t-ai-link { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 44px; margin-top: auto; padding-top: 0.5rem; font-family: var(--font-display), sans-serif; font-weight: 600; color: var(--accent); }
        @media (hover: hover) { .t-ai-link:hover { text-decoration: underline; text-underline-offset: 4px; } }
        @media (min-width: 900px) { .t-ai-rules { grid-template-columns: repeat(3, 1fr); gap: 2.5rem; } }
      `}</style>
    </section>
  );
}
