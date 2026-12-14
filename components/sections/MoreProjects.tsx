"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import Reveal from "@/components/Reveal";
import { DraggableMarquee } from "@/components/ui/draggable-marquee";
import ExpandableCard from "@/components/ExpandableCard";
import type { ExpandableProject } from "@/components/ExpandableCard";

const tier2: ExpandableProject[] = [
  {
    slug: "yelp",
    title: "Yelp Business Performance & Customer Satisfaction",
    course: "BU · BA775 · Business Analytics Toolbox",
    oneliner:
      "SQL and dashboard analysis of the Yelp Open Dataset (about 7M reviews and 150K businesses) to show where engagement concentrates, how categories perform, and what drives satisfaction.",
    tech: ["SQL (BigQuery)", "Tableau", "Power BI", "Python"],
    role: "Project manager (team of six)",
    github: "https://github.com/ataseven64/Yelp-Business-Performance-and-Customer-Satisfaction-Analysis",
    demo: "https://public.tableau.com/app/profile/sai.leela.rahul.pujari7964/viz/YelpBusinessPerformanceandCustomerSatisfactionAnalysis/Story1?publish=yes",
    demo2: "https://public.tableau.com/app/profile/sai.leela.rahul.pujari7964/viz/YelpBusinessPerformanceandCustomerSatisfactionAnalysis/Story2?publish=yes",
    extended:
      "As project manager I led a six-person team through the full analysis: cleaning the business, review and tip tables, writing the BigQuery SQL that answered each business question, and building the Tableau and Power BI dashboards that turned 7M+ reviews into recommendations on where businesses should focus. Activity turned out to be very uneven across states, with Pennsylvania showing the highest business density.",
  },
  {
    slug: "player-valuation",
    title: "Football Player Valuation Model",
    course: "BU · BA810 · Supervised Machine Learning",
    oneliner:
      "Random Forest and Gradient Boosting models forecasting the market value of 3,000+ football players from performance stats and Transfermarkt data.",
    tech: ["Python", "scikit-learn", "Random Forest", "Gradient Boosting"],
    role: "Project manager",
    extended:
      "I managed the project and the modeling work: joining 2024–25 player performance stats with Transfermarkt market values, engineering features, and comparing tree-based models against a baseline. The final model cut RMSE by 11% versus the baseline, and comparing predicted with listed values surfaced 64 players who look undervalued as transfer targets.",
  },
  {
    slug: "alone-tv",
    title: "Alone TV: Survival Patterns",
    course: "BU · BA820 · Unsupervised Machine Learning",
    oneliner:
      "Unsupervised learning on contestants from the survival show Alone, using clustering and dimensionality reduction to find which traits and gear choices go with lasting longer.",
    tech: ["Python", "scikit-learn", "K-Means", "PCA", "Jupyter"],
    role: "Team member (team of four)",
    github: "https://github.com/MikaIsmayilov/B02_Alone_TVShow_Unsupervised_Project",
    extended:
      "Across five milestones our team explored the Alone dataset with K-Means, PCA and hierarchical clustering. I contributed my individual analysis notebook and report to the shared repository and worked on the integrated analysis and final presentation.",
  },
  {
    slug: "dj-transition",
    title: "DJ Transition Intelligence",
    course: "Independent research project",
    oneliner:
      "A local music-intelligence platform that analyses rhythm, harmony and spectral features in DJ sets, compares transition methods, and supports blind A/B listening tests, built toward learning how human DJs mix.",
    tech: ["Python", "FastAPI", "React", "Audio analysis"],
    role: "Solo build · in progress",
    extended:
      "Built as a careful research platform rather than a demo: local audio analysis, streaming DJ-set analysis, transition previews, versioned human annotation, and blind A/B listening tests with clustered analysis. Every dataset goes through an admission ledger, and the project states plainly what isn't established yet: no real model has been trained or claimed to beat human DJs.",
  },
  {
    slug: "ibb-electric-bus",
    title: "Electric Public Buses for Istanbul",
    course: "Sabancı University · Team project",
    oneliner:
      "A business plan for an electric, sustainable public bus service for the Istanbul Metropolitan Municipality (İBB), built on İBB's current bus data and a partnership with the bus maker TEMSA.",
    tech: ["Business planning", "Market research", "Partnership strategy"],
    role: "CEO of the project company (team-elected)",
    extended:
      "We researched İBB's current bus operations to size the opportunity, designed a partnership with TEMSA to maximize revenue, and presented the plan as a company. The team chose me to act as its CEO, so I led the pitch and the decisions behind it.",
  },
  {
    slug: "ai-grocery",
    title: "Human-Free AI Grocery Stores",
    course: "Sabancı University · Team project",
    oneliner:
      "A market study on bringing checkout-free, AI-powered grocery stores to Turkey, built on market data, surveys and interviews, and a marketing report for the project supervisors.",
    tech: ["Market research", "Surveys & interviews", "Marketing strategy"],
    role: "Team member",
    extended:
      "Our team researched the whole market, then surveyed and interviewed university members to see how the concept would have to adapt to work in Turkey. We turned that into a marketing report and presented it to the project supervisors.",
  },
];

// Short category tag shown on each marquee card.
const tags: Record<string, string> = {
  yelp: "SQL · dashboards",
  "player-valuation": "Supervised ML",
  "alone-tv": "Clustering",
  "dj-transition": "Audio · research",
  "ibb-electric-bus": "Business plan",
  "ai-grocery": "Market research",
};

export default function MoreProjects() {
  const [selected, setSelected] = useState<string | null>(null);
  const press = useRef({ x: 0, y: 0 });
  const detailRef = useRef<HTMLDivElement>(null);
  const project = tier2.find((p) => p.slug === selected);

  const onPointerDown = (e: PointerEvent) => {
    press.current = { x: e.clientX, y: e.clientY };
  };

  // The drag library swallows clicks, so pointer-up decides: a pick only if
  // the pointer barely moved. Keyboard activation (detail 0) always picks.
  const pick = (slug: string, e: PointerEvent | null) => {
    if (e && Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) > 6) return;
    setSelected(slug);
    requestAnimationFrame(() =>
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    );
  };

  return (
    <section id="more-projects" className="section">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                Coursework & side projects
              </p>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                  fontWeight: 700,
                  lineHeight: 1.0,
                }}
              >
                More projects
              </h2>
            </div>
            <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: "380px", fontSize: "1rem" }}>
              Team projects from my MSBA and things I build on my own. Drag
              the strip, then pick a card for details and my part in it.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="marquee-edge" style={{ position: "relative" }}>
        <DraggableMarquee
          items={tier2.map((p) => ({ id: p.slug, ...p }))}
          speed={0.6}
          gapClassName="gap-5"
          itemClassName=""
          pauseOnHover
          className="py-6"
          label="More projects. Drag or use the left and right arrow keys."
          renderItem={(item: ExpandableProject, i: number, isDuplicate: boolean) => (
            <button
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              onPointerDown={onPointerDown}
              onPointerUp={(e) => pick(item.slug, e)}
              onClick={(e) => e.detail === 0 && pick(item.slug, null)}
              aria-pressed={selected === item.slug}
              className="mq-card"
              style={{ rotate: i % 2 ? "1.5deg" : "-1.5deg", backgroundColor: i % 2 ? "var(--ground-3)" : "var(--ground-2)" }}
            >
              <span className="eyebrow" style={{ color: i % 2 ? "var(--support)" : "var(--accent)" }}>
                {tags[item.slug]}
              </span>
              <span className="display mq-title">{item.title}</span>
              <span className="eyebrow">{item.role}</span>
            </button>
          )}
        />
      </div>

      <div className="wrap" ref={detailRef} style={{ marginTop: "2rem", scrollMarginTop: "6rem" }}>
        {project ? (
          <ExpandableCard key={project.slug} project={project} index={0} defaultOpen />
        ) : (
          <p className="eyebrow" style={{ textAlign: "center" }}>
            ← Drag · click a card for details →
          </p>
        )}
      </div>

      <style>{`
        .marquee-edge::before, .marquee-edge::after {
          content: ""; position: absolute; top: 0; bottom: 0; width: clamp(2rem, 10vw, 10rem); z-index: 2; pointer-events: none;
        }
        .marquee-edge::before { left: 0; background: linear-gradient(90deg, var(--ground), transparent); }
        .marquee-edge::after { right: 0; background: linear-gradient(270deg, var(--ground), transparent); }
        .mq-card {
          display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem;
          width: 340px; height: 210px; padding: 1.5rem; text-align: left; cursor: inherit;
          border-radius: 18px; border: 1px solid var(--rule-strong); color: var(--paper);
          transition: border-color 220ms var(--ease-out), background-color 220ms var(--ease-out);
        }
        .mq-card:hover, .mq-card[aria-pressed="true"] { border-color: var(--accent); }
        .mq-title { font-size: 1.4rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em; }
        @media (max-width: 640px) { .mq-card { width: 280px; height: 190px; } }
      `}</style>
    </section>
  );
}
