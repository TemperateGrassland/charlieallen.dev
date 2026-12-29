import type { Metadata } from "next";
import Link from "next/link";
import DraftBadge from "../components/DraftBadge";
import { BOOKING_URL } from "../lib/site";
import { caseStudies, visibleCaseStudies } from "../lib/proof";

export const metadata: Metadata = {
  title: "My work",
  description:
    "Things I’ve built: AI tools for real teams, run from a shipping container in Norwich.",
  // Kept out of search until there's a published case study
  robots: caseStudies.some((study) => study.published)
    ? undefined
    : { index: false },
};

export default function Work() {
  const studies = visibleCaseStudies();

  return (
    <>
      <header className="bg-night text-white">
        <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-20">
          <h1 className="font-serif text-[clamp(40px,6.2vw,80px)] leading-[1.04]">
            My work
          </h1>
          <p className="mt-6 max-w-[620px] text-xl">
            Things I’ve built for real teams. Some clients stay anonymous, but
            the work is real.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-6 py-20">
        {studies.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {studies.map((study) => (
              <li key={study.slug}>
                <Link
                  href={`/work/${study.slug}/`}
                  data-umami-event="Open case study"
                  data-umami-event-location="work page"
                  data-umami-event-case-study={study.slug}
                  className="group grid gap-x-12 gap-y-4 bg-paper p-8 no-underline sm:p-10 md:grid-cols-[1fr_auto] md:items-end"
                >
                  <div>
                    <DraftBadge published={study.published} />
                    <p className="text-base">{study.client}</p>
                    <h2 className="mt-2 max-w-[820px] font-serif text-[clamp(28px,3.6vw,44px)] leading-[1.1] text-balance">
                      {study.title}
                    </h2>
                    <p className="mt-4 max-w-[680px] text-xl">{study.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {study.stack.map((s) => (
                        <li key={s} className="bg-white px-3 py-1.5 text-base">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="font-bold whitespace-nowrap underline underline-offset-4 group-hover:decoration-2">
                    Read the case study
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="max-w-[620px]">
            <p className="text-xl">
              Case studies are on their way. In the meantime, I’m happy to talk
              you through what I’ve built.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="Book a chat"
              data-umami-event-location="work page"
              className="btn-sketch mt-8"
            >
              Book a free chat
            </a>
          </div>
        )}
      </div>
    </>
  );
}
