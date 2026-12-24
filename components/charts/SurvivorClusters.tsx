"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

// All 94 contestants as [age, days lasted, group]. Groups come from Ward
// clustering (k = 5) on age, days lasted, placement and medical evacuation, the
// same run as the BA820 M4 notebook.
const points: [number, number, number][] = [[40,56,1],[22,55,1],[34,43,1],[32,39,2],[37,8,2],[44,6,3],[46,4,3],[24,4,2],[41,1,3],[31,0,3],[50,66,1],[44,64,1],[45,59,1],[45,57,1],[35,35,2],[28,21,2],[55,21,3],[44,8,3],[36,7,5],[37,6,3],[36,87,1],[28,86,4],[41,78,1],[49,73,4],[27,72,1],[53,51,3],[34,51,2],[40,35,3],[22,8,5],[37,2,3],[35,75,1],[32,75,1],[61,74,1],[26,74,1],[45,49,1],[40,49,1],[44,14,3],[33,14,2],[44,5,5],[31,5,5],[48,2,3],[19,2,2],[23,1,5],[19,1,5],[24,60,1],[41,56,1],[46,41,1],[50,36,3],[31,35,2],[45,28,3],[32,24,5],[47,9,5],[24,7,2],[30,5,5],[35,77,1],[42,73,1],[39,72,1],[39,69,4],[44,52,4],[31,48,5],[36,32,2],[43,19,3],[38,8,5],[55,4,5],[47,100,1],[31,89,4],[33,80,1],[40,58,1],[33,44,2],[31,44,2],[34,40,2],[45,22,5],[30,12,5],[43,10,3],[40,74,1],[29,73,1],[40,69,4],[36,67,4],[43,37,4],[47,24,3],[42,22,3],[46,21,3],[43,19,3],[48,6,3],[30,78,1],[57,75,1],[31,63,1],[36,52,1],[49,46,4],[35,43,2],[30,42,5],[46,27,5],[39,20,3],[23,15,2]];

// Color = how the run went. An empty circle = taken out for medical reasons.
const groups: Record<number, { name: string; detail: string; color: string; ring?: boolean }> = {
  1: { name: "Long-haul champions", detail: "31 people · 67 days on average", color: "var(--accent)" },
  4: { name: "Resilient medical exits", detail: "9 people · 65 days", color: "var(--accent)", ring: true },
  2: { name: "Mid-game competitors", detail: "16 people · 27 days", color: "var(--support)" },
  3: { name: "Early voluntary exits", detail: "22 people · 16 days", color: "var(--paper-dim)" },
  5: { name: "Early medical exits", detail: "16 people · 14 days", color: "var(--paper-dim)", ring: true },
};

const W = 360;
const H = 250;
const x = (age: number) => 34 + ((age - 15) / 50) * (W - 46);
const y = (days: number) => 212 - (days / 100) * 172;

export default function SurvivorClusters() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  return (
    <div>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Scatter plot of 94 contestants by age and days lasted, in five groups. Two groups last about 65 days or more on average; the other three average 27 days or less."
        style={{ width: "100%", height: "auto", display: "block" }}
      >
        <text x={0} y={14} className="mono" fill="var(--paper-faint)" fontSize="10.5" letterSpacing="1.4">
          DAYS LASTED BY AGE
        </text>
        {[0, 25, 50, 75, 100].map((d) => (
          <g key={d}>
            <line x1={34} x2={W - 8} y1={y(d)} y2={y(d)} stroke="var(--rule)" />
            <text x={26} y={y(d) + 4} textAnchor="end" className="mono" fill="var(--paper-faint)" fontSize="10.5">{d}</text>
          </g>
        ))}
        {[20, 30, 40, 50, 60].map((a) => (
          <text key={a} x={x(a)} y={232} textAnchor="middle" className="mono" fill="var(--paper-faint)" fontSize="10.5">{a}</text>
        ))}
        <text x={W - 8} y={247} textAnchor="end" className="mono" fill="var(--paper-faint)" fontSize="10.5">age</text>
        {points.map(([age, days, g], i) => (
          <motion.circle
            key={i}
            cx={x(age)}
            cy={y(days)}
            r={groups[g].ring ? 3.6 : 4.2}
            fill={groups[g].ring ? "none" : groups[g].color}
            stroke={groups[g].color}
            strokeWidth={groups[g].ring ? 1.6 : 0}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.9 } : {}}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.008 }}
          />
        ))}
      </svg>
      <ul className="t-legend">
        {[1, 4, 2, 3, 5].map((g) => (
          <li key={g}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <circle cx="6" cy="6" r="4.4" fill={groups[g].ring ? "none" : groups[g].color} stroke={groups[g].color} strokeWidth="1.6" />
            </svg>
            <span>{groups[g].name}</span>
            <span className="t-legend-detail">{groups[g].detail}</span>
          </li>
        ))}
      </ul>
      <p className="t-caption">Empty circle: taken out for medical reasons.</p>
    </div>
  );
}
