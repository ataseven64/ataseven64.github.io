"use client";

import Image from "next/image";
import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Timeline } from "@/components/ui/timeline";
import { Drawer, Kind, certifications, skillCount, skills } from "@/components/sections/ResumeBlock";
import Expand from "./Expand";

type Entry = { key: string; when: string; title: string; org: string; kind: Kind; current?: boolean; more?: string[]; link?: { href: string; label: string } };

// This timeline is the résumé: one line per step, and the detail that used to
// sit in separate "Experience" and "Education" lists opens in place.
const path: Entry[] = [
  { key: "sakal", when: "2018", title: "High School Diploma", org: "SAKAL High School · Uşak, Turkey", kind: "School" },
  { key: "sabanci", when: "2020 – 24", title: "B.S. Economics & Management (double major)", org: "Sabancı University, Istanbul · Minor in Business Analytics · High Honor certificate, 3 semesters", kind: "School" },
  {
    key: "club", when: "2021 – 25", title: "Co-President", org: "Sabancı University Sports Club · +25% revenue", kind: "Club Activity",
    more: [
      "Secured ₺500K+ in sponsorships and organized 23 large events for a 5,000+ member organization.",
      "Played two seasons for the Seahawks, the university's American football team.",
    ],
  },
  {
    key: "flo", when: "2023", title: "Data Analyst Intern", org: "FLO Retailing · demand forecasting on 10M+ rows", kind: "Work",
    more: [
      "Analyzed marketing, supply chain and sales across 17 business modules at Turkey's largest footwear retailer.",
      "Reduced manual planning effort by 20% in weekly replenishment decisions.",
    ],
  },
  { key: "bu", when: "2025 – 26", title: "M.S. Business Analytics", org: "Boston University, Questrom · Marketing Analytics concentration · High Honors", kind: "School" },
  { key: "seom", when: "2026 – now", title: "Built SEOM", org: "SEO automation platform, live and tested against Google Lighthouse", kind: "Side Project", current: true, link: { href: "https://burakataseven.com/products/seom/", label: "Visit SEOM" } },
];

const pills = { display: "flex", flexWrap: "wrap", gap: "0.35rem" } as const;

export default function TestAbout() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="t-about">
          <Reveal>
            <div className="t-photo">
              <Image src={site.headshot} alt={site.name} fill sizes="(max-width: 900px) 90vw, 340px" style={{ objectFit: "cover", objectPosition: "center bottom" }} priority />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>About</p>
            <h2 className="display t-quote">
              {site.about.quote} <span style={{ color: "var(--accent)" }}>{site.about.quoteHighlight}</span>
            </h2>
            <p className="prose" style={{ marginBottom: "1rem", maxWidth: 600 }}>
              I like turning data into something a person can actually act on, and I design AI tools so a human approves what matters.
            </p>
            <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: 600 }}>
              When the laptop closes, the music starts. I love listening to music, and sometimes I DJ and mix. I&apos;m also big on the NBA and football (the soccer kind), and I can&apos;t stop checking the markets.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div id="resume" className="t-path-head">
            <h2 className="display t-path-title">The path so far.</h2>
            {site.resume && (
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn-pill" style={{ minHeight: 48, paddingInline: "1.25rem" }}>
                Résumé (PDF) <span aria-hidden="true">↗︎</span>
              </a>
            )}
          </div>
        </Reveal>
        <div className="t-path">
          <Timeline
            data={path.map((e) => ({
              key: e.key,
              when: e.when,
              current: e.current,
              content: (
                <>
                  <p className="display" style={{ fontSize: "1.25rem", fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.25 }}>
                    {e.title}
                    <Kind kind={e.kind} />
                  </p>
                  <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)", marginTop: "0.2rem" }}>{e.org}</p>
                  {e.link && (
                    <a href={e.link.href} target="_blank" rel="noopener noreferrer" className="t-more">
                      {e.link.label} <span aria-hidden="true">↗︎</span>
                    </a>
                  )}
                  {e.more && (
                    <Expand id={`path-${e.key}`} className="t-more" label={(open) => <>{open ? "Less" : "More"}<span className="sr-only"> about {e.title}</span></>}>
                      <ul style={{ listStyle: "none", padding: "0.25rem 0 0", margin: 0, display: "grid", gap: "0.45rem" }}>
                        {e.more.map((m) => (
                          <li key={m} className="prose" style={{ display: "flex", gap: "0.7rem", fontSize: "1rem", lineHeight: 1.6 }}>
                            <span aria-hidden="true" style={{ color: "var(--accent)" }}>→</span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </Expand>
                  )}
                </>
              ),
            }))}
          />

          <div style={{ borderTop: "1px solid var(--rule)" }}>
            <Drawer title="Skills" count={`${skillCount} tools · ${skills["Spoken languages"].length} languages`}>
              <div style={{ display: "grid", gap: "1.25rem" }}>
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <p className="eyebrow" style={{ marginBottom: "0.5rem", letterSpacing: "0.1em" }}>{category}</p>
                    <div style={pills}>
                      {items.map((item) => <span key={item} className="pill">{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </Drawer>
            <Drawer title="Certifications" count={`${certifications.length}`}>
              <div style={{ display: "grid", gap: "1.25rem" }}>
                {certifications.map((c) => (
                  <div key={c.name}>
                    <p className="display" style={{ fontSize: "1.0625rem", fontWeight: 600, letterSpacing: "-0.01em" }}>{c.name}</p>
                    <p className="prose" style={{ fontSize: "1rem", color: "var(--paper-dim)" }}>
                      {c.issuer}{c.date ? ` · ${c.date}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </Drawer>
          </div>
        </div>
      </div>
      <style>{`
        .t-about { display: grid; gap: 2rem; align-items: center; }
        .t-photo { position: relative; aspect-ratio: 10 / 11; max-width: 380px; overflow: hidden; border: 1px solid var(--rule-strong); border-radius: 18px; background: var(--ground-2); }
        .t-quote { font-size: clamp(1.75rem, 3.2vw, 2.6rem); font-weight: 700; line-height: 1.08; margin-bottom: 1.25rem; max-width: 640px; }
        .t-path-title { font-size: clamp(2rem, 4.5vw, 3.25rem); font-weight: 700; line-height: 1; }
        .t-path-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 1.5rem; margin: clamp(3.5rem, 7vw, 5.5rem) 0 2.25rem; }
        .t-path { display: grid; gap: 2rem; align-items: start; }
        /* Phone: start the path at university. */
        @media (max-width: 639px) { .t-path > div:first-child > div:first-child { display: none; } }
        .t-more { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 44px; font-family: var(--font-mono), monospace; font-size: 0.875rem; color: var(--accent); }
        .t-path .drawer-btn { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.25rem 0; cursor: pointer; text-align: left; }
        .t-path .drawer-plus { display: grid; place-items: center; flex: none; width: 2.25rem; height: 2.25rem; border-radius: 50%; border: 1px solid var(--rule-strong); color: var(--accent); font-family: var(--font-mono), monospace; }
        @media (min-width: 900px) {
          .t-about { grid-template-columns: 340px 1fr; gap: 4.5rem; }
          .t-path { grid-template-columns: 6fr 5fr; gap: 5rem; }
        }
      `}</style>
    </section>
  );
}
