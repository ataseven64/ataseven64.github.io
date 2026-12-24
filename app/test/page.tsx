import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Contact from "@/components/sections/Contact";
import Life from "@/components/sections/Life";
import TestHero from "@/components/test/TestHero";
import TestAbout from "@/components/test/TestAbout";
import TestAI from "@/components/test/TestAI";
import TestWork from "@/components/test/TestWork";

// burakataseven.com/test: a draft of the home page built from the Dec 2026
// video review. Hidden from search engines and left out of the sitemap.
export const metadata: Metadata = {
  title: "Draft · Burak Ataseven",
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

export default function TestPage() {
  return (
    <div className="t-page">
      <Nav draft />
      <main>
        <TestHero />
        <TestAbout />
        <TestAI />
        <TestWork />
        <Life />
        <Contact resume />
      </main>
      <Footer />
      <style>{`
        .t-page .section { padding-block: clamp(4.5rem, 7vw, 6rem); }
        /* Touch screens keep :hover after a tap, so the button looked pressed. */
        @media (hover: none) {
          .t-page .obsidian-discover-button:hover .obsidian-discover-button__fill { width: 52px; }
          .t-page .obsidian-discover-button:hover .obsidian-discover-button__icon { transform: none; }
          .t-page .btn-pill:hover { border-color: var(--rule-strong); background-color: transparent; }
        }
      `}</style>
    </div>
  );
}
