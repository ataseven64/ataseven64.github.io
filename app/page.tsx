import Nav from "@/components/Nav";
import { personJsonLd } from "@/lib/structured-data";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import FeaturedWork from "@/components/sections/FeaturedWork";
import MoreProjects from "@/components/sections/MoreProjects";
import ResumeBlock from "@/components/sections/ResumeBlock";
import Contact from "@/components/sections/Contact";
import Life from "@/components/sections/Life";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, build-time data from content/site.ts (no user input).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <FeaturedWork />
        <About />
        <MoreProjects />
        <ResumeBlock />
        <Life />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
