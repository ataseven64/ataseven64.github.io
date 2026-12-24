import Nav from "@/components/Nav";
import JsonLd from "@/components/JsonLd";
import { personJsonLd } from "@/lib/structured-data";
import Footer from "@/components/Footer";
import Contact from "@/components/sections/Contact";
import Life from "@/components/sections/Life";
import TestHero from "@/components/test/TestHero";
import TestAbout from "@/components/test/TestAbout";
import TestAI from "@/components/test/TestAI";
import TestWork from "@/components/test/TestWork";

export default function Home() {
  return (
    <div className="t-page">
      <JsonLd data={personJsonLd()} />
      <Nav />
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
