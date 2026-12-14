import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Source_Serif_4,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { ogImage } from "@/lib/meta";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz", "wdth"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} · ${site.role}`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} · ${site.role}`,
    description: site.description,
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.shortDescription,
    images: [ogImage],
  },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [site.name, "Burak Ataseven portfolio", "business analytics", "data science", "SEOM", "Boston University MSBA"],
  robots: {
    index: true,
    follow: true,
  },
};

// Tints the browser bar on phones to match the page background.
export const viewport: Viewport = {
  themeColor: "#0E1517",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${sourceSerif.variable} ${plexMono.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
