import type { Metadata } from "next";
import { projectMetadata } from "@/lib/meta";
import { projectJsonLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd";
import CaseStudyLayout, { Section, BodyText, BulletList, Figure } from "@/components/CaseStudyLayout";

const PAGE = {
  slug: "fairgame",
  title: "FairGame: Measuring Referee Decisions",
  description:
    "Do referees favour home teams and big clubs? A PySpark study of 14 European football leagues on Google Cloud Dataproc.",
};

export const metadata: Metadata = projectMetadata(PAGE.slug, PAGE.title, PAGE.description);

const REPO = "https://github.com/ataseven64/QST843-FairGame-Referee-Decisions";

export default function FairGame() {
  return (
    <>
    <JsonLd data={projectJsonLd(PAGE.slug, PAGE.title, PAGE.description)} />
    <CaseStudyLayout
      title="FairGame: Measuring Referee Decisions"
      oneliner="Do referees favour the home side and the big clubs? We tested common fan claims with match data from 14 European top-flight leagues, 2012/13 to 2025/26, using PySpark on Google Cloud Dataproc."
      badge="Team project · QST843 Big Data Analytics"
      stats={[
        { value: "14", label: "European leagues" },
        { value: "14", label: "Seasons of matches" },
        { value: "2.2×", label: "Penalty goals for big clubs" },
        { value: "540", label: "Referees profiled" },
      ]}
      tech={["PySpark", "Google Cloud Dataproc", "Spark ML", "GBTRegressor", "Difference-in-differences", "Transfermarkt", "StatsBomb"]}
      github={REPO}
    >
      <Section title="The question">
        <BodyText>
          Fans are sure referees favour the home team and the rich clubs. Our
          team of five split the claims into testable questions and answered
          each one with match, squad-value and referee data, processed in
          PySpark on Google Cloud Dataproc. My two questions were big-club
          treatment and whether VAR changed refereeing.
        </BodyText>
      </Section>

      <Section title="My part 1: are big clubs treated better?">
        <BodyText>
          I compared each team with its opponent in the same match, grouped
          into ten equal groups by how much more the squad is worth than the
          opponent&apos;s. Teams worth over 4.3× their opponent get{" "}
          <strong>0.49 fewer cards per match</strong> (1.81 vs 2.30) and{" "}
          <strong>2.2× the penalty goals</strong> (0.180 vs 0.083). About 60%
          of the card advantage comes from fewer cards per foul, not fewer
          fouls.
        </BodyText>
        <Figure
          src="/work/fairgame-q5-big-club-deciles.png"
          alt="Card and penalty-goal differences by squad-value decile, with 95% confidence intervals."
          caption="Cards and penalty goals by squad-value decile · error bars are 95% confidence intervals"
          width={1292}
          height={494}
        />
      </Section>

      <Section title="My part 2: did VAR change refereeing?">
        <BodyText>
          Leagues adopted VAR in different seasons, so I used a stacked
          difference-in-differences design that compares each league with
          leagues that hadn&apos;t adopted it yet, plus an event study. The
          result: no significant change in penalties, red cards, the home–away
          gap or the big-club gap.
        </BodyText>
        <Figure
          src="/work/fairgame-ml5-var-event-study.png"
          alt="Event study of refereeing outcomes before and after each league adopted VAR."
          caption="Event study around each league's VAR adoption"
          width={1290}
          height={789}
        />
      </Section>

      <Section title="What the team found">
        <BulletList
          items={[
            "Away teams get about 15% more cards (+0.31 per match), in all 14 leagues.",
            "“Fergie time” isn't supported: about 7 extra seconds when the home side trails, not significant.",
            "With no fans in stadiums during COVID, the home card gap disappears. Crowd presence matters; crowd size doesn't.",
            "Referees differ more than chance in every league: 70 of 540 sit outside the 95% limits, against about 27 expected by chance.",
            "An expected-cards model (Spark gradient-boosted trees) beats the league-average baseline by 5.6%; a referee's past record is the strongest predictor.",
          ]}
        />
      </Section>
    </CaseStudyLayout>
    </>
  );
}
