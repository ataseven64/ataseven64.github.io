"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import { projectVisuals } from "./projectVisuals";
import { studies } from "@/components/sections/FeaturedWork";
import { tier2 } from "@/components/sections/MoreProjects";
import Expand from "./Expand";

// Row label (the result, for the main five) and one short text per project. Charts, tech and links come
// from the same lists the home page uses.
const short: Record<string, { kind: string; text: string; team?: string; ai?: string }> = {
  seom: { kind: "SEO audits that match Google Lighthouse 95.8% of the time", text: "Turns a site audit into ready-to-apply fixes for non-technical owners, then proves the change on re-audit.", ai: "Built with AI coding agents. The score itself comes from 34 fixed checks, not an AI guess, so the same site gets the same result every time." },
  "job-agent": { kind: "Searches 9 hiring systems every morning and drafts my applications", text: "Finds real postings every morning, scores them against my résumé and prepares the application. I always click Submit.", ai: "Claude tailors the documents. Each one has to pass a check against a single fact file, so nothing is invented." },
  fairgame: { kind: "Much richer clubs score 2.2x the penalty goals of their opponents", text: "Do referees favour the home side and the big clubs? Fan claims tested on 14 European leagues, 2012/13 to 2025/26.", team: "Team of five" },
  "chart-champ": { kind: "Early flights: 4.9% disrupted. Late-day flights: 14.5%.", text: "Travel-policy advice from 6.4M flights, plus Safe Flight, a demo that scores each flight option by disruption risk.", team: "Team of three · Nov 2026" },
  "eda-framework": { kind: "Raw file to ML model, with a person approving every change", text: "From raw file to model: Claude proposes cleaning steps you approve, then recommends and runs the ML methods worth trying.", team: "BU Questrom AI Hackathon 2026 · with Rahul Pujari", ai: "I worked on the analysis code myself, with Claude as a helper. In the app, Claude drafts each analysis, then the app checks it, runs it on your real data and retries if it fails. It also works as an MCP server with 8 tools." },
  yelp: { kind: "SQL & dashboards", text: "Where engagement concentrates across about 7M reviews and 150K businesses.", team: "Project manager · team of six" },
  "player-valuation": { kind: "Supervised ML", text: "What is a football player worth? We tested models on 3,000+ players, cut the error against a simple baseline and flagged 64 who look undervalued.", team: "Project manager" },
  "alone-tv": { kind: "Unsupervised ML", text: "What types of people last on the survival show Alone? I grouped 94 contestants by age, days lasted, placement and medical exits, without telling the model what to look for.", team: "My part of a team-of-four project" },
  "dj-transition": { kind: "Audio research", text: "Analyzes rhythm, harmony and spectral features in DJ sets, built toward learning how human DJs mix.", team: "In progress" },
  "ibb-electric-bus": { kind: "Business plan", text: "A plan for an electric public bus service, designed around a partnership with the bus maker TEMSA.", team: "CEO of the project company, chosen by the team" },
  "ai-grocery": { kind: "Market research", text: "Could checkout-free grocery stores work in Turkey? Market data, surveys and interviews.", team: "Team project" },
};

function Row({ n, slug, title, live, children }: { n: number; slug: string; title: string; live?: boolean; children: ReactNode }) {
  return (
    <li className="t-row">
      <Expand
        id={`project-${slug}`}
        className="t-row-btn"
        label={() => (
          <>
            <span className="mono t-num">{String(n).padStart(2, "0")}</span>
            <span className="t-row-main">
              <span className="display t-row-title">
                {title}
                {short[slug].ai && <span className="mono t-ai-tag">AI</span>}
                {live && (
                  <span className="eyebrow t-live">
                    <span className="dot-live" /> Live
                  </span>
                )}
              </span>
              <span className="t-row-kind">{short[slug].kind}</span>
            </span>
          </>
        )}
      >
        {children}
      </Expand>
    </li>
  );
}

function Text({ slug, children }: { slug: string; children?: ReactNode }) {
  const { text, team, ai } = short[slug];
  return (
    <div>
      <p className="prose" style={{ maxWidth: 520 }}>{text}</p>
      {team && <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginTop: "0.5rem" }}>{team}</p>}
      {ai && (
        <div className="t-ai-note">
          <p className="mono" style={{ fontSize: "0.875rem", color: "var(--accent)", marginBottom: "0.35rem" }}>How AI is used</p>
          <p className="prose" style={{ fontSize: "1rem", lineHeight: 1.6 }}>{ai}</p>
        </div>
      )}
      {children && <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "1.5rem" }}>{children}</div>}
    </div>
  );
}

const Tech = ({ items }: { items: string[] }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
    {items.map((t) => <span key={t} className="pill">{t}</span>)}
  </div>
);

const Headline = ({ value, label }: { value: string; label: string }) => (
  <p style={{ display: "flex", alignItems: "baseline", gap: "0.35rem 0.75rem", flexWrap: "wrap" }}>
    <span className="display" style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--accent)", lineHeight: 1 }}>{value}</span>
    <span className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)" }}>{label}</span>
  </p>
);

const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="btn-pill t-btn">
    {children} <span aria-hidden="true">↗︎</span>
  </a>
);

export default function TestWork() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="display t-work-title">Projects</h2>
          <p className="prose" style={{ color: "var(--paper-dim)", marginBottom: "2rem" }}>Open any project for the details.</p>
        </Reveal>

        <ol className="t-list">
          {studies.map((s, i) => (
            <Row key={s.slug} n={i + 1} slug={s.slug} title={s.title} live={s.status.kind === "live"}>
              <div className="t-detail">
                <Text slug={s.slug}>
                  <Link href={`/work/${s.slug}`} className="btn-pill t-btn">
                    Case study <span aria-hidden="true">→</span>
                  </Link>
                  {s.live && <Out href={s.live.href}>{s.live.label}</Out>}
                </Text>
                <div className="t-panel">
                  <Headline {...s.headline} />
                  {s.chart}
                  <Tech items={s.tech} />
                </div>
              </div>
            </Row>
          ))}
        </ol>

        <Expand
          id="more-projects"
          className="btn-pill t-btn t-more-projects"
          label={(open) => (open ? "Hide coursework & side projects" : `${tier2.length} more: coursework & side projects`)}
        >
          <ol className="t-list" style={{ marginTop: "1.5rem" }}>
            {tier2.map((p, i) => (
              <Row key={p.slug} n={studies.length + i + 1} slug={p.slug} title={p.title}>
                <div className="t-detail">
                  <Text slug={p.slug}>
                    {(p.github || p.demo) && (
                      <>
                        {p.github && <Out href={p.github}>GitHub</Out>}
                        {p.demo && <Out href={p.demo}>{p.demo2 ? "Dashboard 1" : "View"}</Out>}
                        {p.demo2 && <Out href={p.demo2}>Dashboard 2</Out>}
                      </>
                    )}
                  </Text>
                  {projectVisuals[p.slug] ? (
                    <div className="t-panel">
                      {projectVisuals[p.slug].headline && <Headline {...projectVisuals[p.slug].headline!} />}
                      {projectVisuals[p.slug].body}
                      <Tech items={p.tech} />
                    </div>
                  ) : (
                    <Tech items={p.tech} />
                  )}
                </div>
              </Row>
            ))}
          </ol>
        </Expand>
      </div>
      <style>{`
        .t-work-title { font-size: clamp(2.25rem, 5vw, 3.75rem); font-weight: 700; line-height: 1; margin-bottom: 0.75rem; }
        .t-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--rule-strong); }
        .t-row { border-bottom: 1px solid var(--rule-strong); }
        .t-row-btn { display: flex; align-items: center; gap: 1rem; width: 100%; padding: 1.25rem 0; text-align: left; color: var(--paper); }
        .t-num { color: var(--support); font-size: 1rem; width: 1.75rem; flex: none; align-self: flex-start; padding-top: 0.3rem; }
        .t-row-main { flex: 1; min-width: 0; display: grid; gap: 0.25rem; }
        .t-row-title { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.9rem; font-size: clamp(1.5rem, 2.6vw, 2rem); font-weight: 700; line-height: 1.1; transition: color 200ms ease; }
        .t-row-kind { font-size: 1rem; color: var(--paper-dim); }
        .t-ai-tag { font-size: 0.8125rem; font-weight: 500; line-height: 1; letter-spacing: 0.06em; padding: 0.3rem 0.5rem; border-radius: 6px; color: var(--accent); background: var(--accent-dim); }
        .t-ai-note { max-width: 520px; margin-top: 1.25rem; padding-top: 1.1rem; border-top: 1px solid var(--rule-strong); }
        .t-live { display: inline-flex; align-items: center; gap: 0.5rem; color: var(--accent); }
        .t-row-btn .t-plus { display: grid; place-items: center; flex: none; width: 2.25rem; height: 2.25rem; border-radius: 50%; border: 1px solid var(--rule-strong); color: var(--accent); font-family: var(--font-mono), monospace; }
        .t-detail { display: grid; gap: 1.75rem; padding: 0.5rem 0 2rem; }
        .t-panel { display: grid; gap: 1.5rem; padding: clamp(1.25rem, 3vw, 2rem); border-radius: 18px; border: 1px solid var(--rule-strong); background: linear-gradient(135deg, var(--panel-from) 0%, var(--ground-2) 60%, var(--panel-to) 130%); }
        .t-shot { display: block; width: 100%; height: auto; border-radius: 10px; border: 1px solid var(--rule-strong); }
        .t-caption { margin-top: 0.6rem; font-size: 0.9375rem; line-height: 1.45; color: var(--paper-dim); }
        .t-legend { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; gap: 0.55rem; }
        .t-legend li { display: grid; grid-template-columns: 12px 1fr; align-items: center; gap: 0 0.65rem; font-size: 1rem; line-height: 1.35; }
        .t-legend-detail { grid-column: 2; font-size: 0.9375rem; color: var(--paper-dim); }
        .t-btn { min-height: 48px; padding: 0 1.25rem; }
        .t-more-projects { margin-top: 1.75rem; }
        @media (hover: hover) { .t-row-btn:hover .t-row-title { color: var(--accent); } }
        @media (min-width: 900px) {
          .t-row-main { grid-template-columns: 1fr auto; align-items: center; }
          .t-num { align-self: center; padding-top: 0; }
          .t-detail { grid-template-columns: 1fr 1.1fr; gap: 3.5rem; padding: 0.75rem 0 2.75rem 2.75rem; align-items: start; }
        }
      `}</style>
    </section>
  );
}
