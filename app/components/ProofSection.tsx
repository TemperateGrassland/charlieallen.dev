import Link from "next/link";
import DraftBadge from "./DraftBadge";
import { isVisible, visibleCaseStudies } from "../lib/proof";

/** "Recent work" on the home page: a quote and a case study card. Renders
 *  nothing until something in lib/proof.ts is published. */
export default function ProofSection() {
  const studies = visibleCaseStudies();
  if (studies.length === 0) return null;
  const featured = studies[0];
  const quote = featured.testimonial;

  return (
    <section className="bg-mint">
      <div className="mx-auto max-w-[1200px] px-6 py-22">
        <p className="mb-6 text-sm font-bold tracking-[0.15em] uppercase">
          Recent work
        </p>

        {quote && isVisible(quote) && (
          <figure className="mb-14 max-w-[900px]">
            <DraftBadge published={quote.published} />
            <blockquote className="font-serif text-[clamp(26px,3.2vw,40px)] leading-[1.2]">
              “{quote.quote}”
            </blockquote>
            <figcaption className="mt-5">
              <strong>{quote.name}</strong>, {quote.role}
            </figcaption>
          </figure>
        )}

        <Link
          href={`/work/${featured.slug}/`}
          data-umami-event="Open case study"
          data-umami-event-location="home"
          data-umami-event-case-study={featured.slug}
          className="group block bg-white p-8 no-underline sm:p-10"
        >
          <DraftBadge published={featured.published} />
          <p className="text-base">{featured.client}</p>
          <h2 className="mt-2 max-w-[820px] font-serif text-[clamp(28px,3.6vw,44px)] leading-[1.1] text-balance">
            {featured.title}
          </h2>
          <p className="mt-4 max-w-[680px] text-xl">{featured.summary}</p>
          <p className="mt-6 font-bold underline underline-offset-4 group-hover:decoration-2">
            Read the case study
          </p>
        </Link>
      </div>
    </section>
  );
}
