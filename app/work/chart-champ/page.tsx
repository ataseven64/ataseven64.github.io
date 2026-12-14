import type { Metadata } from "next";
import { projectMetadata } from "@/lib/meta";
import { projectJsonLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd";
import CaseStudyLayout, {
  Section,
  BodyText,
  BulletList,
} from "@/components/CaseStudyLayout";
import DriveVideo, { driveViewUrl } from "@/components/DriveVideo";

const PAGE = {
  slug: "chart-champ",
  title: "Chart Champ Datathon: Cutting Flight Disruption",
  description:
    "A data-driven travel policy for a national corporate travel program, plus Safe Flight, a demo that scores every flight option in a search by disruption risk.",
};

export const metadata: Metadata = projectMetadata(PAGE.slug, PAGE.title, PAGE.description);

const REPO = "https://github.com/MikaIsmayilov/Chart_Champ_Datathon";
const SLIDES = `${REPO}/blob/main/Chart_Champ_Slides_Team2.pdf`;
const VIDEO_ID = "1hB7vmTw8zwyP0oLOC8WcBmsqp2NOdGDN"; // public Google Drive copy of the Safe Flight demo
const VIDEO = driveViewUrl(VIDEO_ID);

export default function ChartChamp() {
  return (
    <>
    <JsonLd data={projectJsonLd(PAGE.slug, PAGE.title, PAGE.description)} />
    <CaseStudyLayout
      title="Chart Champ Datathon: Cutting Flight Disruption"
      oneliner="A data-driven travel policy for a national corporate travel program, plus Safe Flight, a demo that scores every flight option in a search by disruption risk."
      badge="BU Questrom Chart Champ Datathon · Team 2"
      stats={[
        { value: "6,398,056", label: "Flights analyzed" },
        { value: "9.74%", label: "Overall disruption" },
        { value: "4.94% vs 14.48%", label: "Early vs late, matched" },
        { value: "0.751", label: "ROC AUC · reserved dates" },
      ]}
      tech={[
        "Python",
        "pandas",
        "scikit-learn",
        "Gradient boosting",
        "Matplotlib",
        "BTS · NOAA · DB1B",
      ]}
      github={REPO}
      demo={VIDEO}
      demoLabel="Demo video"
    >
      <Section title="Watch the demo">
        <BodyText>
          Safe Flight, our 2:42 demo from the datathon: the model inside a
          booking search, scoring every flight option by disruption risk.
        </BodyText>
        <DriveVideo fileId={VIDEO_ID} title="Safe Flight demo video" caption="Safe Flight demo · 2:42" />
      </Section>

      <Section title="The brief">
        <BodyText>
          At Boston University Questrom&apos;s Chart Champ Datathon (BA891), my
          team (with Mika Ismayilli and Steven Marathias) acted as consultants
          answering an RFP from a national company whose employees fly
          frequently. The ask: recommend travel-policy changes that reduce
          delay and cancellation disruption, with evidence strong enough to
          defend in front of industry judges.
        </BodyText>
        <BodyText>
          We defined <strong>major disruption</strong> as a flight that is
          cancelled, diverted, or arrives 60 or more minutes late. Across the
          official 200,000-flight sample, that happens on 9.74% of flights.
        </BodyText>
      </Section>

      <Section title="The data">
        <BulletList
          items={[
            "The full 2025 BTS on-time population (6,398,056 flights) alongside the official 200,000-flight sample.",
            "NOAA GHCN-Daily weather for 327 airports, joined at origin and destination.",
            "BTS DB1B Ticket fares for 2025 Q1 and Q2: 9,632,721 sampled itineraries, passenger-weighted by reporting carrier (overall average fare $347).",
          ]}
        />
      </Section>

      <Section title="What we found">
        <BulletList
          items={[
            "Disruption climbs through the day, from 4.7% for 06:00 departures to a 16.1% peak at 19:00.",
            "Compared like for like (same route, carrier, and month), early departures (06:00–08:59) disrupted at 4.94% versus 14.48% for late departures (15:00–20:59), across 2,227,943 flights. That is an observed association, not a proven effect of switching a booking.",
            "The mechanism is cascading delay: late-arriving aircraft (39.0%) and carrier causes (32.8%) account for most arrival-delay minutes, with the National Airspace System at 21.6% and weather only 6.5%.",
            "Snow is the exception: disruption rises from 9.6% with no snow at the origin to 20.1% under 1 inch, 34.6% at 1–3 inches, and 45.1% at 3 or more inches.",
            "Arrival buffers matter: 15.79% of flights miss arrival within 30 minutes of schedule, 6.65% within 90 minutes, and 3.30% within 180 minutes, even though the median flight arrives 6 minutes early.",
          ]}
        />
      </Section>

      <Section title="The model and Safe Flight">
        <BodyText>
          We built a supervised gradient boosting model on schedule features
          plus observed weather at origin and destination. It was selected on
          development data and assessed once on reserved dates it never
          trained on (n = 39,649): <strong>ROC AUC 0.751, Brier 0.0792</strong>,
          against 0.500 and 0.0899 for a prevalence baseline.
        </BodyText>
        <BodyText>
          Safe Flight puts that model inside a booking search and scores the
          disruption risk of each flight option. On a Boston to Chicago
          historical replay (1,711 flights), it reached AUC 0.790 overall and
          0.800 for ranking options within the same search. It is a 2025
          historical replay, not a live booking product, with no invented fares
          or availability.
        </BodyText>
      </Section>

      <Section title="The recommendations">
        <BulletList
          items={[
            "Offer earlier departures when suitable options exist.",
            "Use measured delay exposure to inform arrival-buffer discussions.",
            "Pilot before adopting: on defined routes, record offer acceptance, disruption, deadline arrivals, actual airfare and hotel costs, rebooking expense, and traveler satisfaction.",
          ]}
        />
        <BodyText>
          The recommendations are deliberately modest. The data supports
          behavior changes and a pilot; it does not support a savings figure,
          so we claimed none and designed the pilot to measure it honestly.
        </BodyText>
      </Section>

      <Section title="Result and materials">
        <BodyText>
          Team 2 presented on November 7, 2026. The full
          deck is in the{" "}
          <a href={SLIDES} target="_blank" rel="noopener noreferrer" className="link-draw" style={{ color: "var(--accent)" }}>
            slides PDF ↗︎
          </a>{" "}
          and the{" "}
          <a href={VIDEO} target="_blank" rel="noopener noreferrer" className="link-draw" style={{ color: "var(--accent)" }}>
            2:42 demo video ↗︎
          </a>{" "}
          walks through Safe Flight.
        </BodyText>
      </Section>
    </CaseStudyLayout>
    </>
  );
}
