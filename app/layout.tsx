import "./globals.css";
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://charlieallen.dev"),
  title: {
    default: "Charlie Allen | Freelance Software Engineer",
    template: "%s | Charlie Allen",
  },
  description:
    "AI consultant that delivers production quality software for businesses. With over seven years experience of building software for big tech across AI and cybersecurity, I deliver software that is built to consistently deliver value to your business. Fill out a scoping request or reach out for a chat on how I can help you take the next step in your AI journey.",
  keywords: [
    "freelance software engineer UK",
    "software engineer for hire",
    "full-stack developer UK",
    "web application developer",
    "build software for my business",
    "product engineer freelance",
  ],
  openGraph: {
    title: "Charlie Allen | AI Consultant",
    description:
      "AI consultant that delivers production quality software for businesses. With over seven years experience of building software for big tech across AI and cybersecurity, I deliver software that is built to consistently deliver value to your business. Fill out a scoping request or reach out for a chat on how I can help you take the next step in your AI journey.",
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
