"use client";

import { site } from "@/content/site";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { DiscoverButton } from "@/components/ui/discover-button";
import { FlipWords } from "@/components/ui/flip-words";

const socialLinks = [
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
].filter((l) => l.href);

// `resume` adds a link to the PDF beside LinkedIn and GitHub.
export default function Contact({ resume = false }: { resume?: boolean }) {
  const links = resume && site.resume ? [...socialLinks, { label: "Résumé (PDF)", href: site.resume }] : socialLinks;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!site.formspreeId) {
      // No form service set up yet: open the visitor's email app instead.
      const subject = encodeURIComponent(`Message from ${data.get("name") ?? ""}`);
      const body = encodeURIComponent(`${data.get("message") ?? ""}\n\nFrom: ${data.get("name") ?? ""} (${data.get("email") ?? ""})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("idle");
      return;
    }
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="section"
      style={{ position: "relative", overflow: "hidden", paddingBottom: "clamp(5rem, 10vw, 8rem)" }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "50%",
          top: "32%",
          width: "min(900px, 120vw)",
          height: "420px",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(ellipse, color-mix(in srgb, var(--accent) 18%, transparent), transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <div className="wrap" style={{ position: "relative", textAlign: "center" }}>
        <Reveal delay={0.05}>
          <h2
            className="display"
            style={{
              fontSize: "clamp(3.25rem, 10vw, 8rem)",
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              marginBottom: "1.5rem",
            }}
          >
            {site.contact.headingStart}{" "}
            {/* Fixed-width slot sized to the longest word, so "Let's" never moves
                when the word changes. The hidden copies only reserve space. */}
            <em
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                color: "var(--accent)",
                display: "inline-grid",
                position: "relative",
                textAlign: "left",
                marginLeft: "0.25em",
                paddingRight: "0.08em",
              }}
            >
              {site.contact.headingWords.map((w) => (
                <span key={w} aria-hidden="true" style={{ gridArea: "1 / 1", visibility: "hidden", paddingRight: "0.15em" }}>
                  {w}
                </span>
              ))}
              <span style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap" }}>
                <FlipWords words={site.contact.headingWords} duration={2600} />
              </span>
            </em>
            <br />
            {site.contact.headingEnd}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="prose" style={{ color: "var(--paper-dim)", maxWidth: "460px", margin: "0 auto 2.5rem" }}>
            {site.contact.text}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
            {/* Cloudflare rewrites plain email links into a page that returns 404.
                These two comments tell it to leave this one alone. */}
            <span hidden dangerouslySetInnerHTML={{ __html: "<!--email_off-->" }} />
            <DiscoverButton label={site.email} href={`mailto:${site.email}`} external />
            <span hidden dangerouslySetInnerHTML={{ __html: "<!--/email_off-->" }} />
            {links.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-pill">
                {label} <span aria-hidden="true">↗︎</span>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="contact-form" style={{ maxWidth: "640px", margin: "0 auto", textAlign: "left" }}>
          <Reveal delay={0.12}>
            <p className="eyebrow" style={{ marginBottom: "1.25rem", textAlign: "center" }}>
              Or send a message
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="contact-two" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
                <div>
                  <label htmlFor="name" className="eyebrow" style={{ display: "block", marginBottom: "0.5rem" }}>
                    Name
                  </label>
                  <input id="name" name="name" type="text" required className="field" autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="email" className="eyebrow" style={{ display: "block", marginBottom: "0.5rem" }}>
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className="field" autoComplete="email" />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="eyebrow" style={{ display: "block", marginBottom: "0.5rem" }}>
                  Message
                </label>
                <textarea id="message" name="message" required rows={5} className="field" style={{ resize: "vertical" }} />
              </div>

              {status === "sent" ? (
                <p className="mono" style={{ color: "var(--accent)", fontSize: "0.9375rem", letterSpacing: "0.06em" }}>
                  Message sent. I&apos;ll be in touch.
                </p>
              ) : (
                <button type="submit" className="btn-pill" disabled={status === "sending"} style={{ alignSelf: "flex-start", cursor: "pointer" }}>
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              )}

              {status === "error" && (
                <p className="prose" style={{ color: "var(--error)", fontSize: "0.9375rem" }}>
                  Something went wrong. Email me directly at {site.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>

      <style>{`
        .contact-form { padding-top: 4.5rem; }
        /* Phone: the email button above already opens a new message. */
        @media (max-width: 639px) { .contact-form { display: none; } }
        @media (min-width: 560px) {
          .contact-two { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
