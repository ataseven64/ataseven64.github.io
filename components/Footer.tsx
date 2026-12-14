import { site } from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop: "1px solid var(--rule)" }}>
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          paddingTop: "2rem",
          // Clears the fixed dock so it never covers the footer text.
          paddingBottom: "6.5rem",
        }}
      >
        <p className="eyebrow" style={{ letterSpacing: "0.1em" }}>
          © {year} {site.name}
        </p>
        <div style={{ display: "flex", gap: "1.75rem", flexWrap: "wrap" }}>
          <span className="eyebrow" style={{ letterSpacing: "0.1em" }}>
            {site.footerTech}
          </span>
          {site.sourceRepo && <a
            href={site.sourceRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow link-draw"
            style={{ letterSpacing: "0.1em", color: "var(--paper-dim)" }}
          >
            Source ↗︎
          </a>}
        </div>
      </div>
    </footer>
  );
}
