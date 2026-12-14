"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useCountUp } from "./useCountUp";

/**
 * Chart Champ: the headline finding. Major-disruption rate for early vs late
 * departures, matched on route, carrier, and month (full 2025 BTS population,
 * 2,227,943 flights in the two windows). An observed association, not a
 * causal effect of switching a booking, and the caption says so.
 */
const EARLY = 4.94;
const LATE = 14.48;
const MAX = 20;

export default function DepartureWindow() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const early = useCountUp(EARLY, inView, 1100, 150);
  const late = useCountUp(LATE, inView, 1300, 350);

  const W = 360;
  const H = 210;
  const left = 16;
  const right = 60;
  const track = W - left - right;
  const x = (v: number) => left + (v / MAX) * track;

  const rows = [
    { y: 62, label: "Early departures · 06:00–08:59", value: early, target: EARLY, color: "var(--accent)" },
    { y: 128, label: "Late departures · 15:00–20:59", value: late, target: LATE, color: "var(--support)" },
  ];

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Bar chart: matched on route, carrier, and month, early departures were disrupted 4.94% of the time versus 14.48% for late departures, across 2,227,943 flights."
      style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
    >
      <text x={left} y={20} className="mono" fill="var(--paper-faint)" fontSize="10.5" letterSpacing="1.4">
        DISRUPTION % · MATCHED ROUTE, CARRIER, MONTH
      </text>

      {[0, 5, 10, 15, 20].map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={40} y2={152} stroke="var(--rule)" strokeWidth="1" />
          <text x={x(t)} y={166} textAnchor="middle" className="mono" fill="var(--paper-faint)" fontSize="10.5">
            {t}
          </text>
        </g>
      ))}

      {rows.map((r, i) => (
        <g key={r.label}>
          <text x={left} y={r.y - 12} className="mono" fill="var(--paper-dim)" fontSize="11" letterSpacing="0.6">
            {r.label}
          </text>
          <rect x={left} y={r.y} width={track} height={16} fill="color-mix(in srgb, var(--paper) 4%, transparent)" />
          <motion.rect
            x={left}
            y={r.y}
            height={16}
            fill={r.color}
            initial={{ width: 0 }}
            animate={inView ? { width: x(r.target) - left } : {}}
            transition={{ duration: 1.1 + i * 0.2, delay: 0.15 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <text x={x(r.target) + 8} y={r.y + 12} className="mono" fill={r.color} fontSize="13.5" fontWeight={500}>
            {r.value.toFixed(2)}
          </text>
        </g>
      ))}

      <motion.text
        x={left}
        y={194}
        className="mono"
        fill="var(--paper-faint)"
        fontSize="10.5"
        letterSpacing="1"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        n = 2,227,943 FLIGHTS · OBSERVED, NOT CAUSAL
      </motion.text>
    </svg>
  );
}
