"use client";

import { site } from "@/content/site";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { scrollInPage } from "@/lib/in-page-scroll";
import { motion, useReducedMotion } from "motion/react";

// Lucide dropped brand icons in v1; these are its last GitHub/LinkedIn
// outlines (ISC), kept so they match the other stroke icons.
function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Same names and order as the sections on the page.
const items: { label: string; short?: string; section: string; wideOnly?: boolean }[] = [
  { label: "About", section: "about" },
  { label: "AI & tools", short: "AI", section: "ai" },
  { label: "Work", section: "work" },
  { label: "Life", section: "life", wideOnly: true },
  { label: "Contact", section: "contact" },
];

function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/work")) {
      setActive("work");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const probe = window.innerHeight * 0.45;
      let current: string | null = null;
      for (const { section } of items) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= probe) current = section;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return active;
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = useActiveSection();

  // The bar stays visible at all times, on phones too, so the menu is
  // always one tap away. This effect only tracks scrolling for the name pill.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, pointerEvents: "none" }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", height: "64px" }}>
          <Link
            href="/"
            onClick={(e) => scrollInPage(e, "/")}
            className="display brand-pill"
            data-scrolled={scrolled}
            style={{
              pointerEvents: "auto",
              fontSize: "1.25rem",
              fontWeight: 700,
              color: "var(--paper)",
              letterSpacing: "-0.02em",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 12px var(--accent-dim)",
              }}
            />
            {site.name}
          </Link>
          <div className="nav-social" data-scrolled={scrolled}>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><GitHubIcon /></a>
          </div>
        </div>
      </header>

      {/* layoutRoot: the bar is fixed, so page scrolling must not move the highlight. */}
      <motion.nav aria-label="Primary" layoutRoot className="bar-wrap">
        <div className="bar">
          {items.map(({ label, short, section, wideOnly }) => {
            const isActive = section === active;
            const href = `/#${section}`;
            return (
              <Link
                key={section}
                href={href}
                onClick={(e) => scrollInPage(e, href)}
                aria-label={label}
                aria-current={isActive ? "location" : undefined}
                className={wideOnly ? "bar-link bar-wide" : "bar-link"}
              >
                {isActive && (
                  <motion.span
                    layoutId="bar-active"
                    aria-hidden="true"
                    className="bar-active"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className={short ? "bar-text bar-wide" : "bar-text"}>{label}</span>
                {short && <span className="bar-text bar-narrow">{short}</span>}
              </Link>
            );
          })}
          {site.resume && (
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="bar-link bar-resume">
              Résumé
            </a>
          )}
        </div>
      </motion.nav>

      <style>{`
        .brand-pill {
          margin-left: -0.9rem;
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          border: 1px solid transparent;
          transition: background-color 320ms ease, border-color 320ms ease;
        }
        .brand-pill[data-scrolled="true"] {
          background-color: color-mix(in srgb, var(--ground-2) 62%, transparent);
          border-color: var(--rule);
          backdrop-filter: blur(14px) saturate(140%);
          -webkit-backdrop-filter: blur(14px) saturate(140%);
        }
        .nav-social {
          pointer-events: auto;
          display: flex;
          margin: 0 -0.6rem 0 auto;
          border-radius: 999px;
          border: 1px solid transparent;
          transition: background-color 320ms ease, border-color 320ms ease;
        }
        .nav-social[data-scrolled="true"] {
          background-color: color-mix(in srgb, var(--ground-2) 62%, transparent);
          border-color: var(--rule);
          backdrop-filter: blur(14px) saturate(140%);
          -webkit-backdrop-filter: blur(14px) saturate(140%);
        }
        .nav-social a {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          border-radius: 999px;
          color: var(--paper-dim);
          transition: color 200ms ease;
        }
        .nav-social a:hover { color: var(--accent); }
        .bar-wrap {
          position: fixed;
          left: 0;
          right: 0;
          bottom: max(1.25rem, env(safe-area-inset-bottom));
          z-index: 100;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }
        .bar {
          pointer-events: auto;
          display: flex;
          align-items: center;
          gap: 2px;
          padding: 6px;
          border-radius: 999px;
          background: color-mix(in srgb, var(--ground-2) 72%, transparent);
          border: 1px solid var(--rule-strong);
          backdrop-filter: blur(16px) saturate(150%);
          -webkit-backdrop-filter: blur(16px) saturate(150%);
          box-shadow: 0 20px 50px -18px rgba(0, 0, 0, 0.8);
        }
        .bar-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 0 1.1rem;
          border-radius: 999px;
          font-family: var(--font-display), sans-serif;
          font-size: 1rem;
          font-weight: 500;
          white-space: nowrap;
          color: var(--paper-dim);
          transition: color 200ms ease;
        }
        .bar-link:hover { color: var(--paper); }
        .bar-link[aria-current] { color: var(--accent); }
        .bar-active {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: var(--accent-dim);
        }
        .bar-text { position: relative; }
        .bar-resume { margin-left: 4px; background: var(--paper); color: var(--ground); }
        .bar-resume:hover { background: var(--accent); color: var(--ground); }
        .bar-link:focus-visible, .nav-social a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        .bar-narrow { display: none; }
        @media (max-width: 639px) {
          .bar-wide { display: none; }
          .bar-narrow { display: inline; }
          .bar { gap: 0; padding: 5px; }
          .bar-link { padding: 0 clamp(0.55rem, 3vw, 0.85rem); font-size: 0.9375rem; }
        }
      `}</style>
    </>
  );
}
