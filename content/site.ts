// ─────────────────────────────────────────────────────────────
//  YOUR PERSONAL INFO: edit this one file to make the site yours.
//  Filled in from your résumé and GitHub. Check every line.
//  (Projects, résumé and case studies live in their own files;
//   see EDITING.md.)
// ─────────────────────────────────────────────────────────────

export const site = {
  // Identity
  name: "Burak Ataseven",
  role: "Analytics & AI Products", // used in the browser tab title and share previews
  url: "https://burakataseven.com", // where the site is published

  // Short description for Google / link previews
  description:
    "Portfolio of Burak Ataseven (M.S. in Business Analytics, Boston University): data, machine learning and AI projects, including SEOM, an SEO automation platform.",
  shortDescription: "Analytics and AI products, built with a human in the loop.",

  // Contact & links
  email: "ataseven2000@gmail.com",
  github: "https://github.com/ataseven64",
  linkedin: "https://www.linkedin.com/in/burak-ataseven",
  sourceRepo: "", // footer "Source ↗" link; set to your repo URL once you publish this site

  // Contact form: create a free form at https://formspree.io and paste its ID
  // (the part after /f/). While empty, the form opens the visitor's email app.
  formspreeId: "",

  // Files in /public
  headshot: "/burak-headshot.jpg", // replace public/burak-headshot.jpg to change your photo ("" shows your initials)
  resume: "/Burak-Ataseven-Resume.pdf?v=2026-12-24b", // replace this file in public/ to update; set "" to hide the buttons
  resumeDownloadName: "Burak-Ataseven-Resume.pdf",

  // ── Hero (top of the page) ──
  hero: {
    eyebrow: "Boston, MA · MSBA, Boston University · Open to work",
    // Headline: line1 / line2 / [rotating word] + ending
    line1: "I turn messy data",
    line2: "into things people",
    flipWords: ["use", "trust", "act on"],
    ending: ".",
    subtitle:
      "Business analytics graduate and founder of SEOM. I\u00A0analyze large datasets and build AI tools that keep a human in charge of every decision.",
    primaryButton: "See the work",
  },

  // ── Numbers strip under the hero (exactly 4 look best) ──
  stats: [
    { value: 7, decimals: 0, suffix: "M+", label: "Yelp reviews analyzed" },
    { value: 6.4, decimals: 1, suffix: "M", label: "Flights modeled · Chart Champ" },
    { value: 95.8, decimals: 1, suffix: "%", label: "Lighthouse agreement · SEOM" },
    { value: 14, decimals: 0, suffix: "", label: "Football leagues · FairGame" },
  ],

  // ── Selected work heading ──
  work: {
    eyebrow: "Selected work",
    title: "Five projects, from product to proof.",
    intro:
      "A product in production, an agent I use every day, a big-data study, a datathon case, and an open-source tool. Each chart uses the project's real numbers.",
  },

  // ── About ──
  about: {
    photoCaption: "Boston, MA · Questrom School of Business",
    quote: "Economics taught me how decisions get made.",
    quoteHighlight: "Analytics lets me build the tools for them.",
    // Each string is one paragraph.
    paragraphs: [
      "I studied economics and management as a double major at Sabancı University in Istanbul, where I also co-led the university sports club, growing its revenue by 25% through sponsorships and 23 large events. An internship forecasting demand at FLO, Turkey's largest footwear retailer, showed me how much a good analysis can change a weekly decision.",
      "I recently graduated with an M.S. in Business Analytics from Boston University's Questrom School of Business (GPA 3.72). Along the way I founded SEOM, an SEO automation platform now in production, built my own job-search agent, and worked on team projects ranging from 14 European football leagues in PySpark to 6.4 million flights in a datathon.",
      "What ties it together: I like turning data into something a person can actually act on, and I design AI tools so a human approves what matters. Outside work I love listening to music, and sometimes I DJ and mix. I'm looking for analytics, data science and AI product roles. If that's you, say hi.",
    ],
    tags: ["Boston, MA", "Founder · SEOM", "TR · EN"],
  },

  // ── Off the clock (photo section before Contact) ──
  // Photos live in public/life/. "focus" picks which part stays visible when
  // the photo is cropped (CSS object-position). "size": wide (landscape, 2 columns) | narrow (portrait 3:4).
  life: {
    eyebrow: "Off the clock",
    title: "The people behind the work.",
    intro:
      "Every project here was a team effort, and the same goes for everything outside it. A few moments with the people who make Boston (and everywhere else) feel like home.",
    photos: [
      { src: "/life/halloween.jpg", title: "Halloween", note: "Went as a gladiator. Obviously.", alt: "Burak dressed as a Roman gladiator, surrounded by friends in costumes", focus: "50% 60%", size: "wide" },
      { src: "/life/friends.jpg", title: "The crew", note: "Late night out with friends", alt: "Burak and four friends taking a selfie from below at night", focus: "50% 50%", size: "narrow" },
      { src: "/life/td-garden.jpg", title: "TD Garden", note: "Made the jumbotron at a Celtics game", alt: "Burak in a Celtics jersey on the big screen at TD Garden", focus: "50% 50%", size: "narrow" },
      { src: "/life/montenegro-top.jpg", title: "Montenegro", note: "Summer 2026, above the bay with friends", alt: "Burak and three friends sitting on a stone wall on a mountain overlooking the sea in Montenegro", focus: "50% 20%", size: "wide" },
    ],
  },

  // ── Contact ──
  contact: {
    // Big heading: "<start> <highlight> <end>". The highlight cycles through
    // headingWords (the first one shows first and for reduced-motion visitors).
    headingStart: "Let's",
    headingHighlight: "build",
    headingWords: ["build", "create", "analyze", "launch", "achieve", "tackle"],
    headingEnd: "something.",
    text: "I'm looking for analytics, data science, and AI product roles. Open to a conversation, even if you're just exploring.",
  },

  footerTech: "Next.js · GitHub Pages",
};
