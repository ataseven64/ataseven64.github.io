import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Shown for any address that doesn't exist (GitHub Pages serves it as 404.html).
// Links back into the site so visitors and crawlers don't hit a dead end.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Selected work" },
  { href: "/#resume", label: "Résumé" },
  { href: "/#contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <>
      <Nav />
      <main
        className="wrap"
        style={{ minHeight: "80svh", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: "8rem", paddingBottom: "6rem" }}
      >
        <p className="eyebrow" style={{ color: "var(--support)", marginBottom: "1.5rem" }}>
          404 · Page not found
        </p>
        <h1
          className="display"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.035em", marginBottom: "1.5rem" }}
        >
          This page is <span style={{ color: "var(--accent)" }}>off the chart</span>.
        </h1>
        <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: "520px", marginBottom: "2.5rem" }}>
          The link may be old or mistyped. Here are the places worth visiting:
        </p>
        <nav aria-label="Site pages" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="btn-pill">
              {l.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </main>
      <Footer />
    </>
  );
}
