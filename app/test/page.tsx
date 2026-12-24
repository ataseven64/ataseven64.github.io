import type { Metadata } from "next";
import Link from "next/link";

// burakataseven.com/test held the draft of the current home page. The link was
// shared, so it forwards to "/" the same way /portfolio does.
export const metadata: Metadata = {
  title: "Burak Ataseven",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function Test() {
  return (
    <main className="wrap" style={{ paddingTop: "8rem", paddingBottom: "6rem" }}>
      <meta httpEquiv="refresh" content="0;url=/" />
      <p className="prose">
        Taking you to the portfolio… <Link href="/" className="link-draw" style={{ color: "var(--accent)" }}>Continue →</Link>
      </p>
    </main>
  );
}
