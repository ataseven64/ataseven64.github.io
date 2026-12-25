"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";
import Expand from "./Expand";
import { moreTools, toolGroups, type ToolGroup } from "./tool-logos";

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

const count = (groups: ToolGroup[]) => groups.reduce((n, g) => n + g.tools.length, 0);

function Groups({ groups }: { groups: ToolGroup[] }) {
  return (
    <div className="t-tools">
      {groups.map((g) => (
        <div key={g.title}>
          <h3 className="t-tools-title">{g.title}</h3>
          <ul>
            {g.tools.map((t) => (
              <li key={t.name}>
                <svg viewBox={t.box ?? "0 0 24 24"} width="18" height="18" fill="currentColor" fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
                  <path d={t.path} />
                </svg>
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function TestAI() {
  return (
    <section id="ai" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="display t-ai-title">
            I build with AI and data tools <span style={{ color: "var(--accent)" }}>every day.</span>
          </h2>
          <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: 620 }}>
            AI keeps changing, so I keep learning: how the tools work, how to prompt them, and how to build pipelines I can rely on.
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <Groups groups={toolGroups} />
          <Expand
            id="more-tools"
            className="t-more-tools"
            label={(open) =>
              open ? "Show fewer" : (
                <>
                  {/* Phones show four tools per group, so their button counts all of them. */}
                  <span className="t-only-phone">See all {count(toolGroups) + count(moreTools)} tools</span>
                  <span className="t-not-phone">See {count(moreTools)} more tools</span>
                </>
              )
            }
          >
            <Groups groups={moreTools} />
          </Expand>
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
        .t-tools { margin-top: 2.25rem; display: grid; gap: 1.5rem; }
        .t-tools > div { border-top: 1px solid var(--rule); padding-top: 1.5rem; }
        .t-tools-title { font-family: var(--font-display), sans-serif; font-size: 1.25rem; font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; color: var(--paper); margin-bottom: 0.9rem; }
        .t-tools ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.85rem 1rem; }
        .t-tools li { display: flex; align-items: center; gap: 0.55rem; font-family: var(--font-display), sans-serif; font-size: 1rem; font-weight: 400; line-height: 1.5rem; color: var(--paper-dim); }
        .t-more-tools { display: inline-flex; align-items: center; gap: 0.6rem; min-height: 44px; margin-top: 1rem; font-family: var(--font-display), sans-serif; font-size: 1.0625rem; font-weight: 600; color: var(--accent); }
        .t-more-tools .t-plus { font-size: 1.25rem; line-height: 1; }
        #more-tools .t-tools { margin-top: 1rem; }
        .t-only-phone { display: none; }
        @media (max-width: 639px) {
          .t-only-phone { display: inline; }
          .t-not-phone { display: none; }
          .t-tools:has(~ .t-more-tools[aria-expanded="false"]) li:nth-child(n + 5) { display: none; }
        }
        .t-tools svg { flex: none; }
        .t-tools-note { margin-top: 1.25rem; font-size: 0.875rem; color: var(--paper-faint); }
        @media (min-width: 640px) { .t-tools ul { display: flex; flex-wrap: wrap; gap: 0.75rem 1.75rem; } }
        @media (min-width: 900px) {
          .t-tools > div { display: grid; grid-template-columns: 14rem 1fr; column-gap: 2rem; align-items: start; }
          .t-tools-title { margin: 0; }
        }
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
