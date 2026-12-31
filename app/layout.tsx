import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Fonts are bundled with the site (no call to Google at build or page load).
const figtree = localFont({
  src: [
    { path: "./fonts/figtree-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/figtree-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/figtree-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/figtree-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

// Headings. Variable font: every weight, and letter shapes that adjust to
// the size they're set at (optical sizing).
const sourceSerif = localFont({
  src: "./fonts/source-serif-4-latin-variable.woff2",
  weight: "200 900",
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://charlieallen.dev"),
  title: {
    default: "Charlie Allen | AI Consultant",
    template: "%s | Charlie Allen",
  },
  description:
    "I help small businesses, start-ups and contractors build AI safely. No enterprise price tag, no corporate waffle. Review + Plan, Build + Deploy and Maintain + Improve, run from a shipping container in Norwich.",
  keywords: [
    "AI consultant UK",
    "AI consultant for small business",
    "safe AI adoption",
    "local AI deployment",
    "AI automation for business",
    "on-premise AI Norwich",
  ],
  openGraph: {
    title: "Charlie Allen | AI Consultant",
    description:
      "I help small businesses, start-ups and contractors build AI safely. No enterprise price tag, no corporate waffle.",
    url: "https://charlieallen.dev",
    siteName: "Charlie Allen",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${figtree.variable} ${sourceSerif.variable}`}>
      <body className="flex min-h-screen flex-col text-lg leading-normal antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Umami: cookie-free analytics. data-domains stops local dev visits being counted. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="ed65805c-1768-4825-b313-ca66112c9ab9"
          data-domains="charlieallen.dev"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
