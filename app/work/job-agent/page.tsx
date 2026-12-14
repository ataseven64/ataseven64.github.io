import type { Metadata } from "next";
import { projectMetadata } from "@/lib/meta";
import { projectJsonLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd";
import CaseStudyLayout, { Section, BodyText, BulletList } from "@/components/CaseStudyLayout";

const PAGE = {
  slug: "job-agent",
  title: "Job Agent",
  description:
    "A local-first job-search agent: scrapes real postings, scores fit against my résumé, flags sponsorship stance and legitimacy, and prepares applications. I always click Submit.",
};

export const metadata: Metadata = projectMetadata(PAGE.slug, PAGE.title, PAGE.description);

export default function JobAgent() {
  return (
    <>
    <JsonLd data={projectJsonLd(PAGE.slug, PAGE.title, PAGE.description)} />
    <CaseStudyLayout
      title="Job Agent"
      oneliner="A private, local-first job-search agent. It finds real postings every morning, scores each one against my résumé, flags problems, and prepares the application. A person always clicks Submit."
      badge="Private build · used daily"
      stats={[
        { value: "9", label: "Company ATS connectors" },
        { value: "170+", label: "Commits" },
        { value: "100+", label: "Scraper tests" },
        { value: "1", label: "Fact file everything is checked against" },
      ]}
      tech={["Python", "python-jobspy", "TypeScript", "Next.js", "Cloudflare Workers", "D1", "Claude Code skills"]}
    >
      <Section title="Why I built it">
        <BodyText>
          Job boards are noisy: duplicates, reposts, roles that won&apos;t
          sponsor a visa, and listings that aren&apos;t real. I wanted a tool
          that does the searching and the paperwork, while every claim it
          makes about me stays true.
        </BodyText>
      </Section>

      <Section title="How it works">
        <BulletList
          items={[
            "Scraper: pulls postings from LinkedIn, Indeed, ZipRecruiter and Google Jobs, plus company career sites through connectors for Greenhouse, Lever, Ashby, Workday, SmartRecruiters, Workable, Recruitee, Phenom and Amazon.",
            "Filters: relevance, entry level and US location, then enrichment for visa-sponsorship stance and startup tags.",
            "Dashboard: everything lands in one place, grouped and scored by how well it fits my résumé.",
            "Claude Code skills: tailor the résumé, write a cover letter, pre-fill the application form, and build interview prep.",
          ]}
        />
      </Section>

      <Section title="The trust model">
        <BodyText>
          Every field records where it came from, and only postings from the
          company&apos;s own hiring system earn &quot;verified&quot;. Every
          generated document must pass a grounding check against a single
          résumé fact file before it&apos;s delivered, so nothing is invented.
          And the agent never submits anything: I do.
        </BodyText>
      </Section>

      <Section title="Note">
        <BodyText>
          The code is private because it holds my personal data. I&apos;m happy
          to walk through it in a conversation.
        </BodyText>
      </Section>
    </CaseStudyLayout>
    </>
  );
}
