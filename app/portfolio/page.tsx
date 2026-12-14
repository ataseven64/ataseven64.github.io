import type { Metadata } from "next";
import Link from "next/link";

// burakataseven.com/portfolio is an extra address for the portfolio, which
// lives at the root. Static hosting can't send a server redirect, so this
// page forwards instantly in the browser and tells search engines the real
// address is "/".
export const metadata: Metadata = {
  title: "Portfolio",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function Portfolio() {
  return (
    <main className="wrap" style={{ paddingTop: "8rem", paddingBottom: "6rem" }}>
      <meta httpEquiv="refresh" content="0;url=/" />
      <p className="prose">
        Taking you to the portfolio… <Link href="/" className="link-draw" style={{ color: "var(--accent)" }}>Continue →</Link>
      </p>
    </main>
  );
}
