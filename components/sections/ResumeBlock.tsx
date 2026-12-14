"use client";

import { site } from "@/content/site";
import { useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/Reveal";
import DriveVideo from "@/components/DriveVideo";
import { Timeline } from "@/components/ui/timeline";

const education = [
  {
    degree: "M.S. in Business Analytics",
    institution: "Boston University, Questrom School of Business",
    period: "Sep 2025 – Dec 2026",
    notes: ["Graduated", "GPA 3.8", "High Honor Dean's List", "Marketing Analytics concentration"],
  },
  {
    degree: "B.S. in Economics and B.S. in Management (double major), Minor in Business Analytics",
    institution: "Sabancı University, Istanbul",
    period: "Sep 2020 – 2024",
    notes: ["Double major", "High Honor Dean's List"],
  },
  {
    degree: "High School Diploma",
    institution: "SAKAL High School, Uşak, Turkey",
    period: "Graduated 2018",
    notes: [],
  },
];

// Side projects, newest first. videoId: a public Google Drive video to play
// inside the entry. href: a case-study page (starts with "/")
// or an outside link.
const projects: { name: string; status: string; text: string; tech: string; href?: string; videoId?: string }[] = [
  {
    name: "SEOM",
    status: "Live",
    text: "SEO automation platform that turns audits into ready-to-apply fixes, with a human approving anything that touches content.",
    tech: "TypeScript · Supabase · Cloudflare",
    href: "/work/seom",
  },
  {
    name: "DJ Transition Intelligence",
    status: "In progress",
    text: "Music-intelligence platform that analyzes rhythm, harmony and spectral features in DJ sets to learn how human DJs mix.",
    tech: "Python · FastAPI · React · audio analysis",
  },
  {
    name: "Job Agent",
    status: "Private · used daily",
    text: "Finds real postings every morning, scores them against my résumé, flags sponsorship and prepares applications. I click Submit.",
    tech: "Python · Next.js · Claude Code",
    href: "/work/job-agent",
  },
  {
    name: "Chart Champ Datathon",
    status: "Datathon · Nov 2026",
    text: "Travel-policy case on 6.4M flights: early departures disrupt at 4.94% vs 14.48% for late ones, plus Safe Flight, a model that scores each flight option by disruption risk. Watch our 2:42 demo video below.",
    tech: "Python · scikit-learn · gradient boosting",
    href: "/work/chart-champ",
    videoId: "1hB7vmTw8zwyP0oLOC8WcBmsqp2NOdGDN",
  },
  {
    name: "EDA Framework (Business AIlyst)",
    status: "Open source",
    text: "AI-guided path from a raw CSV to cleaned data and recommended supervised and unsupervised ML models, run and explained on your data. First built at the BU Questrom AI Hackathon with Rahul Pujari.",
    tech: "Python · scikit-learn · Claude API · MCP",
    href: "/work/eda-framework",
  },
  {
    name: "This website",
    status: "Live",
    text: "Next.js portfolio with a data-to-chart hero animation, published automatically to GitHub Pages on every push.",
    tech: "Next.js · TypeScript · GitHub Actions",
    href: "https://github.com/ataseven64/ataseven64.github.io",
  },
];

const competitions = [
  {
    name: "Chart Champ Datathon",
    result: "Travel-policy case and the Safe Flight demo",
    org: "BU Questrom (BA891) · Team 2 with Mika Ismayilli and Steven Marathias",
    date: "Nov 2026",
    href: "/work/chart-champ",
  },
  {
    name: "BU Questrom AI Hackathon",
    result: "Built Business AIlyst, raw CSV to finished report",
    org: "Boston University · with Rahul Pujari",
    date: "Apr 2026",
    href: "/work/eda-framework",
  },
  {
    name: "Dream Games Career Days",
    result: "",
    org: "Case on developing and launching a mobile game",
    date: "Mar 2024",
  },
];

const certifications: { name: string; issuer: string; date: string; text?: string; notes?: string[] }[] = [
  {
    name: "Executive Workshop Program (part-time)",
    issuer: "Young Executive Academy, Türkiye",
    date: "Dec 2020 – May 2021",
    text: "Six months of workshops led by industry leaders on strategic decision-making, digital transformation, and sustainable business models.",
    notes: ["Certificate of attendance", "Marketing and Data Analysis"],
  },
  { name: "Google Analytics Certification", issuer: "Google", date: "" },
];

const experience = [
  {
    title: "Founder & Product Manager",
    org: "SEOM, SEO Automation Platform",
    location: "Boston, MA",
    period: "Jun 2026 – Present",
    current: true,
    bullets: [
      "Founded SEOM, a 0-to-1 SEO automation platform turning audits into ready-to-apply fixes for non-technical users; defined the product vision, prioritized the MVP roadmap, and launched to production using AI coding agents.",
      "Designed the evaluation framework for SEOM's 34-check scoring engine, achieving 95.8% agreement with Google Lighthouse and 99% completion across a 100-site benchmark with 10/10 score repeatability.",
      "Established human-in-the-loop guardrails for AI-generated changes, classifying every fix as auto-apply, review-required, or diagnose-only so the product never modifies a customer's website without explicit approval.",
    ],
  },
  {
    title: "Data Analyst Intern",
    org: "FLO Retailing",
    location: "Istanbul, Turkey",
    period: "Jul 2023 – Sep 2023",
    bullets: [
      "Analyzed marketing, supply chain, and sales performance across 17 business modules at Turkey's largest footwear retailer, surfacing demand patterns in Python that informed category planning decisions.",
      "Forecasted demand on 10M+ row datasets in Python and optimized inventory allocation with Excel Solver, reducing manual planning effort by 20% in weekly replenishment decisions.",
    ],
  },
  {
    title: "Co-President",
    org: "Sabancı University Sports Club",
    location: "Istanbul, Turkey",
    period: "Jan 2021 – Jun 2025",
    bullets: [
      "Drove a 25% increase in annual club revenues by securing ₺500K+ in sponsorships and organizing 23 large-scale events for a 5,000+ member organization.",
      "Before becoming co-president, organized and financed club activities: ran planning meetings, secured sponsors with the team, and coordinated the organization department.",
    ],
  },
  {
    title: "Player, Seahawks American Football Team",
    org: "Sabancı University Sports Club",
    location: "Istanbul, Turkey",
    period: "Jun 2020 – Jul 2022",
    bullets: [
      "Played for two seasons and taught the rules of the game to new players.",
    ],
  },
];

const skills = {
  "AI & product": ["AI agent orchestration", "LLM evaluation", "Prompt engineering", "Human-in-the-loop design", "Product strategy", "MVP roadmapping"],
  "Analytics & ML": ["Python", "SQL (BigQuery)", "PySpark", "pandas", "scikit-learn", "Random Forest", "Gradient Boosting", "Forecasting", "R"],
  "BI & tools": ["Power BI", "Tableau", "Excel & Solver", "Stata", "RStudio", "Google Cloud Dataproc", "FastAPI", "TypeScript", "Git", "Claude Code"],
  "Spoken languages": ["Turkish (native)", "English (fluent)"],
};

// Oldest first, so the timeline reads as a path forward to today. One line per role or school; full detail lives in
// the drawers below.
type Kind = "Work" | "School" | "Side Project" | "Competition" | "Club Activity";

const summary: { key: string; when: string; title: string; org: string; kind: Kind; current?: boolean }[] = [
  { key: "sakal", when: "2018", title: "High School Diploma", org: "SAKAL High School · Uşak, Turkey", kind: "School" },
  { key: "yea", when: "2020 – 21", title: "Young Executive Academy", org: "Part-time workshop program · certificate of attendance", kind: "School" },
  { key: "sabanci", when: "2020 – 24", title: "B.S. Economics & Management (double major)", org: "Sabancı University, Istanbul · Minor in Business Analytics · graduated 2024", kind: "School" },
  { key: "club", when: "2021 – 25", title: "Co-President", org: "Sabancı University Sports Club · +25% revenue", kind: "Club Activity" },
  { key: "flo", when: "2023", title: "Data Analyst Intern", org: "FLO Retailing · demand forecasting on 10M+ rows", kind: "Work" },
  { key: "bu", when: "2025 – 26", title: "M.S. Business Analytics", org: "Boston University, Questrom · Marketing Analytics concentration · GPA 3.8 · graduated 2026", kind: "School" },
  { key: "seom", when: "2026 – now", title: "Founder & Product Manager", org: "SEOM · SEO automation platform, live in production", kind: "Side Project", current: true },
];

const skillCount = Object.entries(skills)
  .filter(([category]) => category !== "Spoken languages")
  .reduce((n, [, items]) => n + items.length, 0);

function Drawer({ title, count, children }: { title: string; count: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = `drawer-${title.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div style={{ borderBottom: "1px solid var(--rule)" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="drawer-btn"
      >
        <span style={{ display: "flex", alignItems: "baseline", gap: "0.85rem", flexWrap: "wrap" }}>
          <span className="display" style={{ fontSize: "1.25rem", fontWeight: 600, letterSpacing: "-0.01em" }}>
            {title}
          </span>
          <span className="eyebrow">{count}</span>
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="drawer-plus"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "0.5rem 0.25rem 2rem" }}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Tag colors per kind: Work teal, School amber, Side Project teal outline,
// Competition neutral, Club Activity amber outline.
const kindStyle: Record<Kind, { color: string; background: string; border: string }> = {
  Work: { color: "var(--accent)", background: "var(--accent-dim)", border: "transparent" },
  School: { color: "var(--support)", background: "var(--support-dim)", border: "transparent" },
  "Side Project": { color: "var(--accent)", background: "transparent", border: "var(--accent)" },
  Competition: { color: "var(--paper)", background: "color-mix(in srgb, var(--paper) 10%, transparent)", border: "transparent" },
  "Club Activity": { color: "var(--support)", background: "transparent", border: "var(--support)" },
};

function Kind({ kind }: { kind: Kind }) {
  const k = kindStyle[kind];
  return (
    <span
      className="eyebrow"
      style={{
        fontSize: "0.75rem",
        padding: "0.15rem 0.5rem",
        borderRadius: 999,
        marginLeft: "0.6rem",
        verticalAlign: "middle",
        whiteSpace: "nowrap",
        color: k.color,
        backgroundColor: k.background,
        border: `1px solid ${k.border}`,
      }}
    >
      {kind}
    </span>
  );
}

export default function ResumeBlock() {
  return (
    <section id="resume" className="section">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                Résumé
              </p>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                  fontWeight: 700,
                  lineHeight: 1.0,
                }}
              >
                The path so far.
              </h2>
            </div>
            {site.resume && (
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn-pill">
                Download PDF <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </Reveal>

        <div className="resume-grid">
          <Timeline
            data={summary.map((e) => ({
              key: e.key,
              when: e.when,
              current: e.current,
              content: (
                <>
                  <p className="display" style={{ fontSize: "1.25rem", fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.25 }}>
                    {e.title}
                    <Kind kind={e.kind} />
                  </p>
                  <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginTop: "0.2rem" }}>
                    {e.org}
                  </p>
                </>
              ),
            }))}
          />

          <div style={{ borderTop: "1px solid var(--rule)" }}>
            <Drawer title="Experience details" count={`${experience.length} roles`}>
              <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "2rem" }}>
                {experience.map((e) => (
                  <li key={e.title + e.period}>
                    <p className="mono" style={{ fontSize: "0.875rem", letterSpacing: "0.06em", color: e.current ? "var(--accent)" : "var(--support)", marginBottom: "0.35rem" }}>
                      {e.period}
                    </p>
                    <p className="display" style={{ fontSize: "1.125rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.2rem" }}>
                      {e.title}
                    </p>
                    <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginBottom: "0.75rem" }}>
                      {e.org} · {e.location}
                    </p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                      {e.bullets.map((b) => (
                        <li key={b} className="prose" style={{ display: "flex", gap: "0.7rem", fontSize: "1rem", lineHeight: 1.6 }}>
                          <span aria-hidden="true" style={{ color: "var(--accent)", flexShrink: 0 }}>→</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Drawer>

            <Drawer title="Projects" count={`${projects.length} side projects`}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {projects.map((p) => {
                  const external = p.href?.startsWith("http");
                  return (
                    <div key={p.name}>
                      <p className="display" style={{ fontSize: "1.125rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.3rem" }}>
                        {p.href ? (
                          <a
                            href={p.href}
                            className="link-draw"
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          >
                            {p.name} <span aria-hidden="true" style={{ color: "var(--accent)" }}>{external ? "↗" : "→"}</span>
                          </a>
                        ) : (
                          p.name
                        )}
                      </p>
                      <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginBottom: "0.6rem" }}>
                        {p.text}
                      </p>
                      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                        <span className="pill" style={{ color: "var(--accent)", borderColor: "var(--accent-dim)" }}>
                          {p.status}
                        </span>
                        <span className="pill">{p.tech}</span>
                      </div>
                      {p.videoId && (
                        <DriveVideo fileId={p.videoId} title={`${p.name} demo video`} caption="Safe Flight demo · 2:42" />
                      )}
                    </div>
                  );
                })}
              </div>
            </Drawer>

            <Drawer title="Skills" count={`${skillCount} tools · ${skills["Spoken languages"].length} languages`}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <p className="eyebrow" style={{ marginBottom: "0.5rem", letterSpacing: "0.1em" }}>
                      {category}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                      {items.map((item) => (
                        <span key={item} className="pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Drawer>

            <Drawer title="Education details" count={`${education.length} schools`}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {education.map((e) => (
                  <div key={e.degree}>
                    <p className="display" style={{ fontSize: "1.125rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.25rem" }}>
                      {e.degree}
                    </p>
                    <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginBottom: "0.6rem" }}>
                      {e.institution}
                    </p>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      <span className="pill" style={{ color: "var(--accent)", borderColor: "var(--accent-dim)" }}>
                        {e.period}
                      </span>
                      {e.notes.map((n) => (
                        <span key={n} className="pill">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Drawer>

            <Drawer title="Competitions" count={`${competitions.length}`}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {competitions.map((c) => (
                  <div key={c.name}>
                    <p className="display" style={{ fontSize: "1.125rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.25rem" }}>
                      {c.href ? (
                        <a href={c.href} className="link-draw">
                          {c.name} <span aria-hidden="true" style={{ color: "var(--accent)" }}>→</span>
                        </a>
                      ) : (
                        c.name
                      )}
                    </p>
                    {c.result && (
                      <p className="prose" style={{ fontSize: "1rem", color: "var(--paper)", marginBottom: "0.2rem" }}>
                        {c.result}
                      </p>
                    )}
                    <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginBottom: "0.6rem" }}>
                      {c.org}
                    </p>
                    <span className="pill" style={{ color: "var(--accent)", borderColor: "var(--accent-dim)" }}>
                      {c.date}
                    </span>
                  </div>
                ))}
              </div>
            </Drawer>

            <Drawer title="Certifications" count={`${certifications.length}`}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {certifications.map((c) => (
                  <div key={c.name}>
                    <p className="display" style={{ fontSize: "1.0625rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.25rem" }}>
                      {c.name}
                    </p>
                    <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginBottom: c.text || c.notes ? "0.6rem" : 0 }}>
                      {c.issuer}{c.date && !c.notes ? ` · ${c.date}` : ""}
                    </p>
                    {c.text && (
                      <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginBottom: "0.6rem" }}>
                        {c.text}
                      </p>
                    )}
                    {c.notes && (
                      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                        {c.date && (
                          <span className="pill" style={{ color: "var(--accent)", borderColor: "var(--accent-dim)" }}>
                            {c.date}
                          </span>
                        )}
                        {c.notes.map((n) => (
                          <span key={n} className="pill">
                            {n}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Drawer>
          </div>
        </div>
      </div>

      <style>{`
        .resume-grid { display: grid; grid-template-columns: 1fr; gap: 3rem; align-items: start; }
        .drawer-btn {
          display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 1rem;
          padding: 1.25rem 0.25rem; background: none; border: none; cursor: pointer; color: inherit; text-align: left;
        }
        .drawer-plus {
          display: grid; place-items: center; flex: none; width: 2rem; height: 2rem; border-radius: 50%;
          border: 1px solid var(--rule-strong); color: var(--accent); font-family: var(--font-mono), monospace; font-size: 1.1rem;
          transition: border-color 220ms var(--ease-out);
        }
        .drawer-btn:hover .drawer-plus { border-color: var(--accent); }
        @media (min-width: 960px) {
          .resume-grid { grid-template-columns: 6fr 5fr; gap: 5rem; }
        }
      `}</style>
    </section>
  );
}
