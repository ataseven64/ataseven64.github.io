// The five case studies, in home page order. `result` is the line on each home
// page row and on the "More projects" links under every case study.
export const caseStudies = [
  { slug: "seom", title: "SEOM", result: "SEO audits that match Google Lighthouse 95.8% of the time" },
  { slug: "job-agent", title: "Job Agent", result: "Searches 9 hiring systems every morning and drafts my applications" },
  { slug: "fairgame", title: "FairGame", result: "Much richer clubs score 2.2x the penalty goals of their opponents" },
  { slug: "chart-champ", title: "Chart Champ Datathon", result: "Early flights: 4.9% disrupted. Late-day flights: 14.5%." },
  { slug: "eda-framework", title: "EDA Framework", result: "Raw file to ML model, with a person approving every change" },
] as const;

export const resultOf = (slug: (typeof caseStudies)[number]["slug"]) => caseStudies.find((c) => c.slug === slug)!.result;
