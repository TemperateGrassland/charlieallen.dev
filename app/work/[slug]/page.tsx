import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DraftBadge from "../../components/DraftBadge";
import { caseStudies, isVisible, visibleCaseStudies } from "../../lib/proof";

// Every case study gets a page at build time (static export needs at least
// one). Unpublished ones show "not found" on the live site and aren't in the
// sitemap; in `npm run dev` they show with a Draft label.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

const find = (slug: string) =>
  visibleCaseStudies().find((study) => study.slug === slug);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const study = find((await params).slug);
  if (!study) return { robots: { index: false } };
  return {
    title: study.title,
    description: study.summary,
    robots: study.published ? undefined : { index: false },
  };
}

const heading = "font-serif text-[clamp(30px,4vw,48px)] leading-[1.1]";

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const study = find((await params).slug);
  if (!study) notFound();
  const quote = study.testimonial;
  const quoteText = quote ? (quote.fullQuote ?? [quote.quote]) : [];

  return (
    <article>
      <header className="bg-night text-white">
        <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-20">
          <DraftBadge published={study.published} />
          <p className="text-lg text-moon">Case study · {study.client}</p>
          <h1 className="mt-4 max-w-[960px] font-serif text-[clamp(38px,5.6vw,72px)] leading-[1.04] text-balance">
            {study.title}
          </h1>
          <p className="mt-6 max-w-[680px] text-xl">{study.summary}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-14 px-6 py-20 md:grid-cols-2">
        <section>
          <h2 className={heading}>What was going wrong</h2>
          <div className="mt-6 space-y-4">
            {study.problem.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </section>
        <section>
          <h2 className={heading}>What I built</h2>
          <div className="mt-6 space-y-4">
            {study.built.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {study.stack.map((s) => (
              <li key={s} className="bg-paper px-3 py-1.5 text-base">
                {s}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-sun">
        <div className="mx-auto max-w-[1200px] px-6 py-18">
          <h2 className={heading}>What changed</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {study.results.map((r) => (
              <li key={r.label} className="border-t-2 border-ink pt-5">
                <span className="block font-serif text-[clamp(34px,4vw,52px)] leading-none">
                  {r.figure}
                </span>
                <span className="mt-2 block">{r.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {quote && isVisible(quote) && (
        <section className="bg-lilac">
          <figure className="mx-auto max-w-[1200px] px-6 py-20">
            <DraftBadge published={quote.published} />
            <blockquote className="max-w-[900px] space-y-5 font-serif text-[clamp(24px,2.6vw,32px)] leading-[1.3]">
              {quoteText.map((p, i) => (
                <p key={p.slice(0, 32)}>
                  “{p}
                  {i === quoteText.length - 1 && "”"}
                </p>
              ))}
            </blockquote>
            <figcaption className="mt-5">
              <strong>{quote.name}</strong>, {quote.role}
            </figcaption>
          </figure>
        </section>
      )}

    </article>
  );
}
