import "./globals.css";
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://charlieallen.dev"),
  title: {
    default: "Charlie Allen | AI Consultant",
    template: "%s | Charlie Allen",
  },
  description:
    "I help small businesses, start-ups and contractors build AI safely. No enterprise price tag, no corporate waffle. Review, Plan, Build and Deploy, run from a shipping container in Norwich.",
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
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
