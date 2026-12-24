"use client";

import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import type { ReactNode } from "react";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import BarCompare from "@/components/charts/BarCompare";
import StepFlow from "@/components/charts/StepFlow";
import DepartureWindow from "@/components/charts/DepartureWindow";

type Status = { label: string; kind: "live" | "team" | "wip" };

type Study = {
  slug: string;
  href?: string;
  title: string;
  oneliner: string;
  finding: string;
  headline: { value: string; label: string };
  tech: string[];
  role: string;
  status: Status;
  chart: ReactNode;
  // Optional link to the live product, shown next to "Read the case study".
  live?: { href: string; label: string };
};

export const studies: Study[] = [
  {
    slug: "seom",
    title: "SEOM",
    live: { href: "https://burakataseven.com/products/seom/", label: "Visit SEOM" },
    status: { label: "Live", kind: "live" },
    role: "Founder & product manager",
    oneliner:
      "An SEO automation platform that turns a site audit into ready-to-apply fixes for non-technical owners. It crawls a site, runs 34 checks, scores Site Health and AI Search Health, writes the fixes, and proves the change on re-audit.",
    finding: "95.8% agreement with Google Lighthouse · 99% completion on a 100-site benchmark",
    headline: { value: "95.8%", label: "agreement with Lighthouse" },
    tech: ["TypeScript", "React", "Supabase", "Cloudflare Workers", "AI coding agents"],
    chart: (
      <BarCompare
        title="SCORING BENCHMARK · %"
        max={100}
        ticks={[0, 25, 50, 75, 100]}
        rows={[
          { label: "Agreement with Google Lighthouse", value: 95.8 },
          { label: "Audits completed · 100-site benchmark", value: 99 },
          { label: "Score repeatability · 10 of 10 runs", value: 100, tone: "support" },
        ]}
        ariaLabel="Bar chart: 95.8% agreement with Google Lighthouse, 99% audit completion on a 100-site benchmark, and identical scores on 10 of 10 repeat runs."
      />
    ),
  },
  {
    slug: "job-agent",
    title: "Job Agent",
    status: { label: "Private build", kind: "team" },
    role: "Solo build · 170+ commits",
    oneliner:
      "A local-first job-search agent. Every morning it pulls real postings from job boards and company career sites, scores each against my résumé, flags visa-sponsorship stance and suspicious listings, then tailors the résumé and prepares the application. I always click Submit.",
    finding: "9 company-ATS connectors · every generated document checked against one fact file",
    headline: { value: "9", label: "company ATS connectors" },
    tech: ["Python", "TypeScript", "Next.js", "Cloudflare Workers", "Claude Code"],
    chart: (
      <StepFlow
        title="DAILY PIPELINE"
        steps={[
          { label: "Scrape", detail: "Job boards + Greenhouse, Lever, Workday…" },
          { label: "Score", detail: "Fit against the résumé fact file" },
          { label: "Flag", detail: "Sponsorship stance · legitimacy" },
          { label: "Tailor", detail: "Résumé, cover letter, interview prep" },
          { label: "Human submits", detail: "Nothing is sent without me", human: true },
        ]}
        ariaLabel="Pipeline: scrape postings, score fit, flag sponsorship and legitimacy, tailor documents, and a human submits."
      />
    ),
  },
  {
    slug: "fairgame",
    title: "FairGame",
    status: { label: "Big data", kind: "team" },
    role: "Team of five · big-club & VAR analysis",
    oneliner:
      "Do referees favour the home side and the big clubs? A PySpark study of 14 European top-flight leagues from 2012/13 to 2025/26 on Google Cloud Dataproc, testing fan claims with match, squad-value and referee data.",
    finding: "Clubs worth 4×+ their opponent: 0.49 fewer cards and 2.2× the penalty goals per match",
    headline: { value: "2.2×", label: "penalty goals for big clubs" },
    tech: ["PySpark", "Google Cloud Dataproc", "Spark ML", "Difference-in-differences"],
    chart: (
      <BarCompare
        title="CARDS PER MATCH · SAME MATCH, EACH SIDE"
        max={2.5}
        ticks={[0, 0.5, 1, 1.5, 2, 2.5]}
        decimals={2}
        rows={[
          { label: "Side worth 4×+ less than its opponent", value: 2.3, tone: "support" },
          { label: "Side worth 4×+ more than its opponent", value: 1.81 },
        ]}
        note="−0.49 CARDS · 60% FROM FEWER CARDS PER FOUL"
        ariaLabel="Bar chart: teams worth over four times their opponent get 1.81 cards per match versus 2.30, 0.49 fewer."
      />
    ),
  },
  {
    slug: "chart-champ",
    title: "Chart Champ Datathon",
    status: { label: "Datathon", kind: "team" },
    role: "Team of three · Nov 2026",
    oneliner:
      "A consulting case for a national corporate travel program: 6.4M flights of 2025 BTS data, NOAA weather for 327 airports, and DB1B fares, turned into travel-policy recommendations and Safe Flight, a demo that scores each flight option by disruption risk.",
    finding: "Matched early vs late departures: 4.94% vs 14.48% disrupted · AUC 0.751 on reserved dates",
    headline: { value: "6.4M", label: "2025 flights analyzed" },
    tech: ["Python", "pandas", "scikit-learn", "Gradient boosting", "Matplotlib"],
    chart: <DepartureWindow />,
  },
  {
    slug: "eda-framework",
    title: "EDA Framework",
    status: { label: "Open source", kind: "team" },
    role: "BU Questrom AI Hackathon 2026 · with Rahul Pujari",
    oneliner:
      "AI-assisted data analysis from raw file to model. Claude profiles every column and proposes cleaning steps you approve one by one, then reads the cleaned data and recommends the supervised and unsupervised ML methods worth running, runs them on your data, and explains the results.",
    finding: "Supervised + unsupervised ML recommendations · every change needs a human yes · 8 MCP tools",
    headline: { value: "4–6", label: "ML methods suggested" },
    tech: ["Python", "FastAPI", "pandas", "scikit-learn", "statsmodels", "Claude API", "MCP"],
    chart: (
      <StepFlow
        title="RAW FILE TO MODEL"
        steps={[
          { label: "Upload & profile", detail: "Nulls, types, skew, outliers per column" },
          { label: "Clean with your approval", detail: "Claude proposes fixes, you approve each", human: true },
          { label: "Recommend ML", detail: "Supervised + unsupervised, ranked by value" },
          { label: "Run & explain", detail: "Models on your data, plain-language results" },
          { label: "Export", detail: "Clean data, charts, change log" },
        ]}
        ariaLabel="Pipeline: upload and profile, clean with your approval of each fix, Claude recommends supervised and unsupervised ML methods, runs them and explains results, export."
      />
    ),
  },
];

function StatusMark({ status }: { status: Status }) {
  const color = status.kind === "live" ? "var(--accent)" : status.kind === "wip" ? "var(--support)" : "var(--paper-faint)";
  return (
    <span className="eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem", color }}>
      {status.kind === "live" && <span className="dot-live" />}
      {status.label}
    </span>
  );
}

function StudyText({ study, index }: { study: Study; index: number }) {
  const href = study.href ?? `/work/${study.slug}`;
  const external = !!study.href;
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        <span className="eyebrow" style={{ color: "var(--support)" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <StatusMark status={study.status} />
        <span className="eyebrow">{study.role}</span>
      </div>
      <h3
        className="display"
        style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 700,
          lineHeight: 1.0,
          letterSpacing: "-0.03em",
          marginBottom: "1.1rem",
        }}
      >
        {study.live ? (
          <a href={study.live.href} target="_blank" rel="noopener noreferrer" className="study-title-link">
            {study.title}
          </a>
        ) : (
          study.title
        )}
      </h3>
      <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: "540px", marginBottom: "1.25rem" }}>
        {study.oneliner}
      </p>
      <p
        className="mono"
        style={{
          fontSize: "0.9375rem",
          color: "var(--accent)",
          marginBottom: "1.75rem",
          display: "flex",
          alignItems: "center",
          gap: "0.6rem",
        }}
      >
        <span aria-hidden="true" style={{ width: "14px", height: "1px", background: "var(--accent)", flex: "none" }} />
        {study.finding}
      </p>
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="btn-pill study-link"
        >
          Read the case study <span aria-hidden="true">{external ? "↗︎" : "→"}</span>
        </Link>
        {study.live && (
          <a href={study.live.href} target="_blank" rel="noopener noreferrer" className="btn-pill study-link">
            {study.live.label} <span aria-hidden="true">↗︎</span>
          </a>
        )}
      </div>
    </div>
  );
}

function StudyPanel({ study }: { study: Study }) {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        padding: "clamp(1.5rem, 3vw, 2.25rem)",
        borderRadius: "22px",
        border: "1px solid var(--rule-strong)",
        background: "linear-gradient(135deg, var(--panel-from) 0%, var(--ground-2) 60%, var(--panel-to) 130%)",
        boxShadow: "0 40px 80px -30px rgba(0, 0, 0, 0.7)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
        <StatusMark status={study.status} />
        <div style={{ textAlign: "right" }}>
          <p
            className="display"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)", fontWeight: 800, color: "var(--accent)", lineHeight: 1 }}
          >
            {study.headline.value}
          </p>
          <p className="eyebrow" style={{ marginTop: "0.5rem" }}>
            {study.headline.label}
          </p>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", minHeight: 0 }}>{study.chart}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {study.tech.map((t) => (
          <span key={t} className="pill">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function FeaturedWork() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                {site.work.eyebrow}
              </p>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                  fontWeight: 700,
                  lineHeight: 1.0,
                  maxWidth: "640px",
                }}
              >
                {site.work.title}
              </h2>
            </div>
            <p
              className="prose"
              style={{ color: "var(--paper-dim)", maxWidth: "380px", fontSize: "1rem" }}
            >
              {site.work.intro}
            </p>
          </div>
        </Reveal>

        <StickyScroll
          content={studies.map((s, i) => ({
            key: s.slug,
            body: <StudyText study={s} index={i} />,
            panel: <StudyPanel study={s} />,
          }))}
        />
      </div>
    </section>
  );
}
