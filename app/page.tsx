import Link from "next/link";
import { BOOKING_URL } from "./lib/site";
import ProblemPicker, { type Problem } from "./components/ProblemPicker";
import ProofSection from "./components/ProofSection";

const problems: Problem[] = [
  {
    id: "where-to-start",
    problem: "We know AI could help. We don’t know where to start.",
    answer:
      "Start with a chat. I’ll look at how you work and tell you what’s worth doing, and what isn’t.",
    service: "Review + Plan",
    colour: "#9be0c2",
  },
  {
    id: "own-way",
    problem: "Everyone’s using it, but all in their own way.",
    answer:
      "Different tools, company data going in, and nobody really in control. I’ll find out what’s being used and help you agree a safe way to do it.",
    service: "Review + Plan",
    colour: "#ffd65c",
  },
  {
    id: "same-prompts",
    problem: "We type the same prompts in every single day.",
    answer:
      "You’ve got the tools, but you’re still doing the legwork. I’ll build something that gets on with it, and checks with you when it matters.",
    service: "Build + Deploy",
    colour: "#c7b5f5",
  },
  {
    id: "own-data",
    problem: "We want to use it, but keep hold of our data.",
    answer:
      "You can do both. I’ll set it up on a machine you own, so your data stays with you.",
    service: "Build + Deploy",
    colour: "#ff9a80",
  },
  {
    id: "small-team",
    problem: "We’re a small team. We need someone who gets this stuff.",
    answer:
      "That can be me. I’ll keep an eye on your systems, fix what’s not working and make them better as things change.",
    service: "Maintain + Improve",
    colour: "#ffc2dd",
  },
];

const employers = [
  { company: "Amazon", team: "Alexa AI team" },
  { company: "bet365", team: "Innovation team" },
  { company: "Darktrace", team: "Platform team" },
];

const sectionHeading =
  "font-serif text-[clamp(36px,5vw,62px)] leading-[1.08] text-balance";

export default function Home() {
  return (
    <>
      {/* Hero: the container park photo, fading up into the navy header */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <picture>
          <source
            type="image/webp"
            srcSet="/container-yard-960.webp 960w, /container-yard-1600.webp 1600w, /container-yard-2400.webp 2400w"
            sizes="100vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/container-yard-1600.jpg"
            alt="A yard of colourful shipping containers under festoon lights in Norwich"
            width={1600}
            height={765}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
        </picture>
        {/* Navy wash so the headline reads over the sky */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#14223a_0%,rgba(20,34,58,0.7)_20%,rgba(20,34,58,0.6)_58%,rgba(20,34,58,0.15)_88%)]"
        />
        <div className="mx-auto max-w-[1200px] px-6 pt-11 pb-[clamp(110px,17vw,240px)] text-center">
          <h1 className="mx-auto max-w-[1020px] font-serif [text-shadow:0_2px_24px_rgba(12,22,38,0.55)] text-[clamp(42px,6.2vw,80px)] leading-[1.04] text-balance">
            Building &amp; Shipping AI
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-xl text-balance [text-shadow:0_1px_14px_rgba(12,22,38,0.7)]">
            for people and organisations who want to make things better, not
            just faster
          </p>
          <div className="mt-7.5 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <Link
              href="/contact"
              data-umami-event="Say hello"
              data-umami-event-location="home hero"
              className="btn-sketch"
            >
              say hello
            </Link>
            <Link href="/services/" className="py-3 underline underline-offset-4">
              how I help
            </Link>
          </div>
        </div>
      </section>

      {/* What I help with */}
      <section className="bg-container">
        <div className="mx-auto max-w-[1200px] px-6 py-22">
          <h2 className="max-w-[980px] font-serif text-[clamp(28px,3.6vw,44px)] leading-[1.2] text-pretty">
            Getting AI to do something clever is the easy bit now. Getting it to
            do something useful, every day, without anyone worrying about it, is
            the bit I help with.
          </h2>
        </div>
      </section>

      {/* The tick list */}
      <section id="whats-up" className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-22">
          <h2 className={sectionHeading}>Where are you right now?</h2>
          <p className="mt-3.5 mb-8 text-xl">Tick whatever sounds familiar.</p>

          <ProblemPicker problems={problems} />

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a
              href={BOOKING_URL}
              data-umami-event="Book a chat"
              data-umami-event-location="home problem list"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sketch"
            >
              Talk it through, free
            </a>
            <Link href="/services" className="py-3 font-bold underline underline-offset-4">
              What’s involved?
            </Link>
          </div>
        </div>
      </section>

      {/* Who you'll be working with */}
      <section className="bg-lilac">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-16 gap-y-10 px-6 py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile-1.jpeg"
            alt="Charlie Allen smiling, in a purple and blue patterned football shirt"
            width={922}
            height={1153}
            loading="lazy"
            className="aspect-[3/4] w-full max-w-[360px] flex-none object-cover"
          />
          <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start gap-5">
            <h2 className={sectionHeading}>Who you’ll be working with</h2>
            <p className="text-xl">
              Me, Charlie. I’ve worked on this stuff inside some of the world’s
              biggest companies. I’ve seen that it works best when every team can
              use it and people stay in charge. Now I bring that to the places
              where it can do the most good, from a shipping container in Norwich.
            </p>
            <Link href="/about" className="py-2.5 font-bold underline underline-offset-4">
              Get to know me
            </Link>

            <div className="mt-4 w-full border-t-2 border-ink pt-6">
              <p>Before the container, you might remember me from</p>
              <ul className="mt-4 flex flex-wrap justify-between gap-x-12 gap-y-5">
                {employers.map((employer) => (
                  <li key={employer.company}>
                    <span className="block font-serif text-[34px] leading-[1.1]">
                      {employer.company}
                    </span>
                    {employer.team}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Recent work: hidden until a case study in lib/proof.ts is published */}
      <ProofSection />
    </>
  );
}
