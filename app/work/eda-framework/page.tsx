import type { Metadata } from "next";
import { projectMetadata } from "@/lib/meta";
import { projectJsonLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd";
import CaseStudyLayout, { Section, BodyText, BulletList } from "@/components/CaseStudyLayout";

const PAGE = {
  slug: "eda-framework",
  title: "EDA Framework",
  description:
    "AI-assisted data analysis: Claude cleans your data with your approval, then recommends supervised and unsupervised machine learning methods, runs them on the data and explains the results.",
};

export const metadata: Metadata = projectMetadata(PAGE.slug, PAGE.title, PAGE.description);

export default function EdaFramework() {
  return (
    <>
    <JsonLd data={projectJsonLd(PAGE.slug, PAGE.title, PAGE.description)} />
    <CaseStudyLayout
      title="EDA Framework"
      oneliner="AI-assisted data analysis from raw file to model. Claude profiles and cleans your data with your approval, then recommends the supervised and unsupervised machine learning methods worth running, runs them on your data, and explains what it found."
      badge="Open source · BU Questrom AI Hackathon 2026"
      stats={[
        { value: "8", label: "MCP tools" },
        { value: "4–6", label: "ML methods recommended per dataset" },
        { value: "100%", label: "Changes approved by a person" },
        { value: "2", label: "Ways to use it: browser or Claude Code" },
      ]}
      tech={["Python", "FastAPI", "pandas", "scikit-learn", "statsmodels", "Claude API", "MCP"]}
      github="https://github.com/ataseven64/eda-framework"
    >
      <Section title="Where it started">
        <BodyText>
          Rahul Pujari and I built the first version at the BU Questrom AI
          Hackathon 2026, under the name Business AIlyst. The pitch: business
          analysts don&apos;t have a data team, and existing tools describe
          data but don&apos;t clean it, model it or deliver a report. Our
          answer was a guided workflow from raw CSV to a finished report:
          profile, clean, explore, engineer features, pick an analysis
          strategy, train real models, and export a dashboard and Excel
          report, with the user approving every transformation.
        </BodyText>
      </Section>

      <Section title="Why">
        <BodyText>
          Cleaning data is where most analysis time goes, and it&apos;s easy to
          let an AI &quot;just fix it&quot; without knowing what changed. I
          wanted the speed of AI suggestions with a person deciding every
          change and a full record of what was done.
        </BodyText>
      </Section>

      <Section title="How it works">
        <BulletList
          items={[
            "Overview: shape, missing values, memory, duplicate rows and a data preview.",
            "Columns: type, missing values, mean, spread, skew, outliers and top values for every column.",
            "Proposals: Claude reasons about the data and returns prioritized transformations, each with an explanation.",
            "Approve or reject each proposal, or apply everything pending in one click.",
            "History: a full transformation log, and export to CSV or Excel.",
          ]}
        />
      </Section>

      <Section title="Beyond cleaning: ML recommendations">
        <BodyText>
          Once the data is clean, EDA Framework doesn&apos;t stop at charts.
          Claude reads the dataset, works out what it&apos;s about, and
          recommends 4–6 specific analysis methods ranked by how much value
          they would add, each with the reason it fits this data.
        </BodyText>
        <BulletList
          items={[
            "Supervised ML: regression, classification and forecasting models, such as random forests or gradient boosting, with the target column to predict.",
            "Unsupervised ML: clustering, PCA and anomaly detection to find segments and outliers no one labeled.",
            "NLP and statistics when the data calls for it: sentiment and topic modeling on text columns, ANOVA, t-tests, chi-square and causal methods.",
          ]}
        />
        <BodyText>
          Pick a recommendation and it goes further: Claude writes the analysis
          code, the app checks and runs it on your real data with scikit-learn
          and statsmodels (retrying automatically if it fails, with a time
          limit), returns the metrics and charts, and explains the results in
          plain language.
        </BodyText>
      </Section>

      <Section title="Inside Claude Code">
        <BodyText>
          The same engine runs as an MCP server, so you can work with a dataset
          from a Claude conversation: load it, profile it, generate proposals,
          apply the ones you choose, and export. There are eight tools, including{" "}
          <code>profile_dataset</code>, <code>generate_proposals</code> and{" "}
          <code>apply_proposal</code>.
        </BodyText>
      </Section>
    </CaseStudyLayout>
    </>
  );
}
