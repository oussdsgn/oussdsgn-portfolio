import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/data/site";
import "./globals.css";

// Archivo (variable width + weight) carries structure; Instrument Serif carries voice.
const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://oussdsgn.vercel.app"),
  title: { default: `${site.fullName} · Designer in ${site.city}`, template: `%s | ${site.fullName}` },
  description: `${site.fullName} (${site.name}) is a multidisciplinary designer in ${site.city}: brand identity, campaigns, packaging, editorial and digital work.`,
  openGraph: { title: `${site.fullName} · Designer in ${site.city}`, type: "website", url: "/" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f1ede4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SiteChrome header={<Header />} footer={<Footer />}>{children}</SiteChrome>
      </body>
    </html>
  );
}
