"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Hero visual: "messy data becomes a clean chart".
 *
 * A cloud of dots drifts around, then snaps into a chart. Every time `step`
 * changes (the headline's rotating word changed), the dots scatter briefly
 * and re-form into the next chart: bars, a rising trend, then a donut.
 * Plain canvas, no libraries. Colors come from the CSS theme tokens.
 */

const N = 150; // number of dots
const SCATTER_MS = 650; // how long the dots stay messy between charts
const FORM_MS = 950; // how long they take to snap into the chart
const STAGGER = 0.3; // share of FORM_MS spread across dots (left-to-right feel)

type Pt = { x: number; y: number; hi?: boolean };

// Small seeded random so the layout is the same on every load.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ── Chart shapes, in a 0..1 square (y grows downward) ──────────────────
const SPACING = 0.034;

function bars(): Pt[] {
  const heights = [5, 7, 6, 10, 9, 15, 23]; // dots per column, 2 columns per bar → 150
  const barW = 2;
  const gap = 1.5;
  const total = heights.length * barW + (heights.length - 1) * gap;
  const x0 = 0.5 - (total * SPACING) / 2 + SPACING / 2;
  const base = 0.5 + (23 * SPACING) / 2 - SPACING / 2;
  const pts: Pt[] = [];
  heights.forEach((h, b) => {
    for (let c = 0; c < barW; c++) {
      for (let r = 0; r < h; r++) {
        pts.push({
          x: x0 + (b * (barW + gap) + c) * SPACING,
          y: base - r * SPACING,
          hi: b === heights.length - 1,
        });
      }
    }
  });
  return pts;
}

function trend(): Pt[] {
  const rand = rng(7);
  const pts: Pt[] = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const x = 0.12 + t * 0.76;
    const curve = Math.pow(t, 1.6);
    const spread = 0.07 * (1 - t * 0.7);
    const y = 0.84 - curve * 0.66 + (rand() - 0.5) * spread;
    pts.push({ x, y, hi: t > 0.86 });
  }
  return pts;
}

function donut(): Pt[] {
  const pts: Pt[] = [];
  const rings = [
    { r: 0.36, n: 66 },
    { r: 0.295, n: 50 },
    { r: 0.23, n: 34 },
  ];
  rings.forEach(({ r, n }) => {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      pts.push({ x: 0.5 + Math.cos(a) * r, y: 0.5 + Math.sin(a) * r, hi: i / n < 0.32 });
    }
  });
  return pts;
}

const SHAPES = [bars(), trend(), donut()];

// Where each dot wanders while the data is "messy".
const scatterSeeds = (() => {
  const rand = rng(42);
  return Array.from({ length: N }, () => ({
    x: 0.08 + rand() * 0.84,
    y: 0.08 + rand() * 0.84,
    ax: 0.02 + rand() * 0.04,
    ay: 0.02 + rand() * 0.04,
    sx: 0.0004 + rand() * 0.0007,
    sy: 0.0004 + rand() * 0.0007,
    ph: rand() * Math.PI * 2,
  }));
})();

function scatterAt(i: number, t: number) {
  const s = scatterSeeds[i];
  return {
    x: s.x + Math.sin(t * s.sx + s.ph) * s.ax,
    y: s.y + Math.cos(t * s.sy + s.ph * 1.3) * s.ay,
  };
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export default function DataToChart({ step }: { step: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  // Animation state lives in a ref so the draw loop never re-renders React.
  const state = useRef({
    mode: "scatter" as "scatter" | "form",
    wasFormed: false, // whether the dots were a chart when this scatter began
    start: 0,
    shape: 0,
    from: Array.from({ length: N }, (_, i) => scatterAt(i, 0)),
    pos: Array.from({ length: N }, (_, i) => scatterAt(i, 0)),
  });

  // A word change: scatter now, re-form into the next chart after SCATTER_MS.
  useEffect(() => {
    const st = state.current;
    st.wasFormed = st.mode === "form";
    st.mode = "scatter";
    st.start = performance.now();
    st.from = st.pos.map((p) => ({ ...p }));
    st.shape = step % SHAPES.length;
  }, [step]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue("--accent").trim() || "#5EEAD4";
    const support = css.getPropertyValue("--support").trim() || "#FBBF24";
    const rule = css.getPropertyValue("--rule-strong").trim() || "rgba(238,244,242,0.18)";

    let size = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.min(rect.width, rect.height);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, (rect.width - size) / 2 * dpr, (rect.height - size) / 2 * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    // Reduced motion: show the first chart, fully formed, and never move.
    if (reduceMotion) {
      state.current.mode = "form";
      state.current.start = -1e9;
      state.current.from = SHAPES[0].map(({ x, y }) => ({ x, y }));
    }

    function draw(now: number) {
      raf = 0;
      const st = state.current;
      const shape = SHAPES[st.shape];
      const elapsed = now - st.start;

      if (st.mode === "scatter" && elapsed >= SCATTER_MS && !reduceMotion) {
        st.mode = "form";
        st.start = now;
        st.from = st.pos.map((p) => ({ ...p }));
      }

      const formed = st.mode === "form" ? clamp01((now - st.start) / FORM_MS) : 0;
      ctx!.clearRect(-size, -size, size * 3, size * 3);

      // Baseline under the bar chart, fading in as the bars form.
      if (st.shape === 0 && formed > 0) {
        ctx!.globalAlpha = formed * 0.9;
        ctx!.strokeStyle = rule;
        ctx!.lineWidth = 1;
        const y = (0.5 + (23 * SPACING) / 2 + SPACING * 0.6) * size;
        ctx!.beginPath();
        ctx!.moveTo(0.1 * size, y);
        ctx!.lineTo(0.9 * size, y);
        ctx!.stroke();
      }

      const r = Math.max(2, size * SPACING * 0.3);
      for (let i = 0; i < N; i++) {
        let target: { x: number; y: number };
        let k: number;
        if (st.mode === "scatter") {
          target = scatterAt(i, now);
          k = easeInOut(clamp01(elapsed / SCATTER_MS));
        } else {
          const delay = (shape[i].x - 0.1) * STAGGER; // sweep left to right
          k = easeInOut(clamp01((now - st.start) / FORM_MS - delay));
          // A slow breath once formed, so the chart never looks frozen.
          const breathe = reduceMotion ? 0 : Math.sin(now * 0.002 + i * 0.35) * 0.0025 * k;
          target = { x: shape[i].x, y: shape[i].y + breathe };
        }
        const p = {
          x: st.from[i].x + (target.x - st.from[i].x) * k,
          y: st.from[i].y + (target.y - st.from[i].y) * k,
        };
        st.pos[i] = p;

        // Messy dots are dim teal; formed dots light up, with the chart's
        // highlight (tallest bar, latest points, donut slice) in amber.
        const brightness = st.mode === "form" ? k : st.wasFormed ? 1 - k : 0;
        ctx!.globalAlpha = 0.32 + 0.63 * brightness;
        ctx!.fillStyle = st.mode === "form" && shape[i].hi && k > 0.5 ? support : accent;
        ctx!.beginPath();
        ctx!.arc(p.x * size, p.y * size, r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      if (visible && !document.hidden) raf = requestAnimationFrame(draw);
    }

    const onVisibility = () => {
      if (!document.hidden && visible && !raf) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" style={{ width: "100%", height: "100%", display: "block" }} />;
}
