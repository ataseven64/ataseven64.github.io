import type { Metadata } from "next";
import { projectMetadata } from "@/lib/meta";
import { projectJsonLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd";
import CaseStudyLayout, { Section, BodyText, BulletList } from "@/components/CaseStudyLayout";

const PAGE = {
  slug: "seom",
  title: "SEOM",
  description:
    "An SEO automation platform that turns audits into ready-to-apply fixes, with a 34-check scoring engine and human approval for anything that touches content.",
};

export const metadata: Metadata = projectMetadata(PAGE.slug, PAGE.title, PAGE.description);

export default function Seom() {
  return (
    <>
    <JsonLd data={projectJsonLd(PAGE.slug, PAGE.title, PAGE.description)} />
    <CaseStudyLayout
      title="SEOM"
      oneliner="Honest SEO audits that fix what they find, and prove the change. SEOM crawls a website, judges it check by check, writes the actual fixes, and shows the score improvement on re-audit."
      badge="Live · Founder & product manager"
      badgeColor="signal"
      stats={[
        { value: "34", label: "Deterministic checks" },
        { value: "95.8%", label: "Agreement with Lighthouse" },
        { value: "99%", label: "Completion · 100-site benchmark" },
        { value: "10/10", label: "Score repeatability" },
      ]}
      tech={["TypeScript", "React", "Vite", "Supabase", "Cloudflare Workers", "AI coding agents"]}
      demo="https://burakataseven.com/products/seom/"
      demoLabel="Visit SEOM"
    >
      <Section title="The problem">
        <BodyText>
          Most SEO tools hand a site owner a long list of issues written for SEO
          specialists, then stop. Small businesses don&apos;t need a to-do list.
          They need the fix, in plain language, and proof that it worked.
        </BodyText>
        <BodyText>
          The promise I set for the product: win everything on the owner&apos;s
          side of the line, and say honestly what sits on the other side. SEOM
          never promises a #1 ranking. Success means a verified improvement in
          the technical score.
        </BodyText>
      </Section>

      <Section title="How it works">
        <BulletList
          items={[
            "Crawl: up to 100 pages, polite and robots-respecting, seeded from the sitemap.",
            "Check: 34 deterministic checks, each mapped to a ranking factor, with a severity and an action tier.",
            "Score: two numbers, Site Health and AI Search Health, calculated only from facts SEOM can verify in the public crawl.",
            "Fix pack: generates the actual artifacts, such as robots.txt, sitemaps, structured data, social tags and canonical fixes.",
            "Re-audit: the same scope and rules again, reporting a verified improvement, no change, or a loss.",
          ]}
        />
      </Section>

      <Section title="Human in the loop">
        <BodyText>
          Every fix is classified as <strong>auto-fix</strong> (safe machine
          artifacts), <strong>review-required</strong> (a person approves the
          diff), or <strong>diagnose-only</strong> (advice when the fix lives
          elsewhere). The product never changes a customer&apos;s website
          without explicit approval.
        </BodyText>
      </Section>

      <Section title="Proving the score">
        <BodyText>
          I designed the evaluation framework for the scoring engine before
          trusting it in production. On a 100-site benchmark it completed 99%
          of audits, its decisions agreed with Google Lighthouse 95.8% of the
          time where both tools judge the same thing, and repeated runs gave
          the same score 10 times out of 10.
        </BodyText>
      </Section>

      <Section title="My role">
        <BodyText>
          I founded SEOM and own the product: the vision, the rubric behind
          every check, the MVP roadmap, and the launch to production. I built
          it with AI coding agents, which made the evaluation and guardrail
          work the most important part of the job.
        </BodyText>
      </Section>
    </CaseStudyLayout>
    </>
  );
}
