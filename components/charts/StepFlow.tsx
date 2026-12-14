"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

/**
 * A vertical pipeline: numbered steps joined by a line that draws in, with
 * one step (the human checkpoint) highlighted in the support color.
 * Reusable: pass steps of { label, detail, human? }.
 */
export type Step = { label: string; detail: string; human?: boolean };

export default function StepFlow({ title, steps, ariaLabel }: { title: string; steps: Step[]; ariaLabel: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  const W = 360;
  const top = 46;
  const step = 42;
  const cx = 26;
  const H = top + (steps.length - 1) * step + 24;
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel}
      style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
    >
      <text x={16} y={20} className="mono" fill="var(--paper-faint)" fontSize="10.5" letterSpacing="1.4">
        {title}
      </text>
      <motion.line
        x1={cx}
        x2={cx}
        y1={top}
        y2={top + (steps.length - 1) * step}
        stroke="var(--rule-strong)"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 1.4, ease }}
      />
      {steps.map((s, i) => {
        const y = top + i * step;
        const color = s.human ? "var(--support)" : "var(--accent)";
        return (
          <motion.g
            key={s.label}
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.22, ease }}
          >
            <circle cx={cx} cy={y} r={10} fill="var(--ground-2)" stroke={color} strokeWidth="1.2" />
            <text x={cx} y={y + 3.5} textAnchor="middle" className="mono" fill={color} fontSize="11">
              {i + 1}
            </text>
            <text x={cx + 22} y={y - 1} className="mono" fill={s.human ? color : "var(--paper)"} fontSize="12.5" fontWeight={500}>
              {s.label}
            </text>
            <text x={cx + 22} y={y + 14} className="mono" fill="var(--paper-faint)" fontSize="10.5">
              {s.detail}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
