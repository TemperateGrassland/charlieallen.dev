"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EMAIL } from "../lib/site";

/** "Get in touch" block. Left out on the contact page, which it links to. */
export default function FooterCta() {
  const pathname = usePathname();
  if (pathname.replace(/\/$/, "") === "/contact") return null;

  return (
    <div className="mb-20">
      <h2 className="mx-auto max-w-[820px] font-serif text-[clamp(36px,5vw,62px)] leading-[1.08] text-balance">
        Want to make things better?
      </h2>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
        <Link
          href="/contact"
          data-umami-event="Get in touch"
          data-umami-event-location="footer"
          className="btn-sketch"
        >
          Get in touch
        </Link>
        <a
          href={`mailto:${EMAIL}`}
          data-umami-event="Email"
          data-umami-event-location="footer"
          className="py-3 underline underline-offset-4"
        >
          {EMAIL}
        </a>
      </div>
    </div>
  );
}
