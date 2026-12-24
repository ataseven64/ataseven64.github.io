import type { ReactNode } from "react";
import BarCompare from "@/components/charts/BarCompare";
import SurvivorClusters from "@/components/charts/SurvivorClusters";

// Results shown when a coursework or side project is opened. Every number comes
// from the project's own final notebook or dashboard.
function Shot({ src, width, height, alt, caption, href }: { src: string; width: number; height: number; alt: string; caption: string; href?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src={src} width={width} height={height} alt={alt} loading="lazy" className="t-shot" />;
  return (
    <figure style={{ margin: 0 }}>
      {href ? <a href={href} target="_blank" rel="noopener noreferrer">{img}</a> : img}
      <figcaption className="t-caption">{caption}</figcaption>
    </figure>
  );
}

export const projectVisuals: Record<string, { headline?: { value: string; label: string }; body: ReactNode }> = {
  // BA775 Tableau story: average reactions per review by user segment.
  yelp: {
    headline: { value: "6×", label: "more reactions for Elite reviewers than casual ones" },
    body: (
      <>
        <BarCompare
          title="REACTIONS PER REVIEW · USEFUL + FUNNY + COOL"
          max={8}
          ticks={[0, 2, 4, 6, 8]}
          rows={[
            { label: "Elite reviewers", value: 7.051 },
            { label: "Power users", value: 3.27 },
            { label: "Regular users", value: 1.933 },
            { label: "Casual users", value: 1.179, tone: "support" },
          ]}
          ariaLabel="Bar chart of average reactions per review: Elite 7.1, Power 3.3, Regular 1.9, Casual 1.2."
        />
        <Shot
          src="/work/yelp-tableau-dashboard.jpg"
          width={965}
          height={678}
          alt="Tableau dashboard with a US map of Yelp businesses, review activity by year, top categories and rating consistency"
          caption="Our Tableau dashboard. Tap it to open the live version."
          href="https://public.tableau.com/app/profile/sai.leela.rahul.pujari7964/viz/YelpBusinessPerformanceandCustomerSatisfactionAnalysis/Story1?publish=yes"
        />
      </>
    ),
  },
  // BA810 final notebook: test-set RMSE and tuned Random Forest importances.
  "player-valuation": {
    headline: { value: "64", label: "players who look undervalued" },
    body: (
      <>
        <BarCompare
          title="PREDICTION ERROR · RMSE, €M · LOWER IS BETTER"
          max={12}
          ticks={[0, 3, 6, 9, 12]}
          rows={[
            { label: "Linear regression · baseline", value: 11.52, tone: "support" },
            { label: "Random Forest, tuned · 11% less error", value: 10.21 },
            { label: "Gradient Boosting · 15% less error", value: 9.75 },
          ]}
          ariaLabel="Bar chart of prediction error in millions of euros: linear regression 11.5, tuned Random Forest 10.2, Gradient Boosting 9.8. Lower is better."
        />
        <BarCompare
          title="WHAT THE MODEL RELIES ON MOST · %"
          max={30}
          ticks={[0, 10, 20, 30]}
          rows={[
            { label: "Minutes played", value: 25.9 },
            { label: "Goals", value: 20.4 },
            { label: "Assists", value: 20 },
          ]}
          ariaLabel="Bar chart of the top three features in the Random Forest: minutes played 25.9%, goals 20.4%, assists 20.0%."
        />
      </>
    ),
  },
  "alone-tv": {
    headline: { value: "5", label: "types of survivor among 94 contestants" },
    body: <SurvivorClusters />,
  },
  "dj-transition": {
    body: (
      <Shot
        src="/work/dj-audio-analyzer.jpg"
        width={1148}
        height={892}
        alt="Audio analyzer screen showing estimated tempo, key and energy above a waveform with beat markers"
        caption="The audio analyzer finding tempo, key and beats in a synthetic test track."
      />
    ),
  },
};
