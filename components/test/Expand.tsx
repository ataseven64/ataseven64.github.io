"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { motion } from "motion/react";

// A button that opens its content underneath. `label` draws the button.
// The content is always in the page (closed = zero height and inert), so search
// engines can read it and follow its links.
export default function Expand({
  id,
  className,
  label,
  children,
}: {
  id: string;
  className: string;
  label: (open: boolean) => ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={className}
        style={{ cursor: "pointer" }}
      >
        {label(open)}
        <motion.span aria-hidden="true" className="t-plus" animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }}>
          +
        </motion.span>
      </button>
      <motion.div
        id={id}
        inert={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ overflow: "hidden" }}
      >
        {children}
      </motion.div>
    </>
  );
}
