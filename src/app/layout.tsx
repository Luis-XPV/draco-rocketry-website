import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

// Display: Mokoto (Drizy Studio) — DRACO's brand display face, used for hero
// text, section titles, the navbar, and other high-impact moments. Single
// weight (Regular); impact comes from scale, not boldness.
const mokoto = localFont({
  src: "./fonts/Mokoto-Demo.ttf",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

// Body: technical, credible engineering sans.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// Mono: technical "data readout" labels, eyebrows, and metric units.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://draco-rocketry.vercel.app"),
  title: {
    default: `${site.name} — Engineering Puerto Rico's Future in Aerospace`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "DRACO",
    "rocketry",
    "Puerto Rico",
    "UPRM",
    "NASA Student Launch",
    "high-power rocketry",
    "aerospace",
    "STEM",
  ],
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    images: [{ url: site.logo }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050507",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${mokoto.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen bg-ink-950 font-sans text-platinum antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand-500 focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
