"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOOKING_URL } from "../lib/site";
import { visibleCaseStudies } from "../lib/proof";

// "My work" appears once there's at least one published case study
// (always in `npm run dev`, where drafts show).
const navLinks = [
  { href: "/services", label: "My services" },
  { href: "/about", label: "My story" },
  ...(visibleCaseStudies().length ? [{ href: "/work", label: "My work" }] : []),
];

export default function Navbar() {
  const pathname = usePathname();
  // A case study page counts as being in "My work"
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="bg-night text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 pt-6 pb-2">
        <Link href="/" className="block" aria-label="Charlie Allen, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/charlie-allen-logo.svg"
            alt=""
            width={324}
            height={52}
            className="h-9 w-auto sm:h-11"
          />
        </Link>

        <nav className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-medium sm:gap-x-7 sm:text-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`py-2.5 decoration-sun decoration-2 underline-offset-8 hover:underline ${
                isActive(link.href) ? "underline" : "no-underline"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={BOOKING_URL}
            data-umami-event="Book a chat"
            data-umami-event-location="header"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 underline underline-offset-4"
          >
            Book a chat
          </a>
        </nav>
      </div>
    </header>
  );
}
