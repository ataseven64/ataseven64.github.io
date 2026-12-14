"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useCountUp } from "./useCountUp";

/**
 * Horizontal bar chart in the site's style. Reusable: pass rows of
 * { label, value } and the axis max. Bars draw in when scrolled into view.
 */
export type BarRow = { label: string; value: number; tone?: "accent" | "support" };

function Bar({
  row,
  i,
  y,
  max,
  decimals,
  suffix,
  inView,
  x,
  left,
}: {
  row: BarRow;
  i: number;
  y: number;
  max: number;
  decimals: number;
  suffix: string;
  inView: boolean;
  x: (v: number) => number;
  left: number;
}) {
  const shown = useCountUp(row.value, inView, 1100 + i * 150, 150 + i * 150);
  const color = row.tone === "support" ? "var(--support)" : "var(--accent)";
  const track = x(max) - left;
  return (
    <g>
      <text x={left} y={y - 10} className="mono" fill="var(--paper-dim)" fontSize="11" letterSpacing="0.6">
        {row.label}
      </text>
      <rect x={left} y={y} width={track} height={14} fill="color-mix(in srgb, var(--paper) 4%, transparent)" />
      <motion.rect
        x={left}
        y={y}
        height={14}
        fill={color}
        initial={{ width: 0 }}
        animate={inView ? { width: x(row.value) - left } : {}}
        transition={{ duration: 1.1 + i * 0.15, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
      <text x={x(row.value) + 8} y={y + 11} className="mono" fill={color} fontSize="13.5" fontWeight={500}>
        {shown.toFixed(decimals)}
        {suffix}
      </text>
    </g>
  );
}

export default function BarCompare({
  title,
  rows,
  max,
  ticks,
  decimals = 1,
  suffix = "",
  note,
  ariaLabel,
}: {
  title: string;
  rows: BarRow[];
  max: number;
  ticks: number[];
  decimals?: number;
  suffix?: string;
  note?: string;
  ariaLabel: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  const W = 360;
  const left = 16;
  const right = 64;
  const top = 58;
  const step = 54;
  const H = top + rows.length * step + (note ? 34 : 14);
  const x = (v: number) => left + (v / max) * (W - left - right);
  const axisBottom = top + (rows.length - 1) * step + 26;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel}
      style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
    >
      <text x={left} y={20} className="mono" fill="var(--paper-faint)" fontSize="10.5" letterSpacing="1.4">
        {title}
      </text>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={34} y2={axisBottom} stroke="var(--rule)" strokeWidth="1" />
          <text x={x(t)} y={axisBottom + 14} textAnchor="middle" className="mono" fill="var(--paper-faint)" fontSize="10.5">
            {t}
          </text>
        </g>
      ))}
      {rows.map((r, i) => (
        <Bar
          key={r.label}
          row={r}
          i={i}
          y={top + i * step}
          max={max}
          decimals={decimals}
          suffix={suffix}
          inView={inView}
          x={x}
          left={left}
        />
      ))}
      {note && (
        <motion.text
          x={left}
          y={H - 4}
          className="mono"
          fill="var(--accent)"
          fontSize="11"
          letterSpacing="1"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.3 }}
        >
          {note}
        </motion.text>
      )}
    </svg>
  );
}
