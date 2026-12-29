import Link from "next/link";
import Image from "next/image";
import { BOOKING_URL } from "./lib/site";
import ProblemPicker, { type Problem } from "./components/ProblemPicker";
import ProofSection from "./components/ProofSection";

const problems: Problem[] = [
  {
    id: "review",
    problem: "We all use ChatGPT. Nobody’s talked about it.",
    answer:
      "Client details are going in and nobody’s set any rules. I’ll find out what’s being used and help you make it safe.",
    service: "Review",
    colour: "#9be0c2",
  },
  {
    id: "plan",
    problem: "I know it could help. I don’t know where to start.",
    answer:
      "There’s a new tool every week and they all promise the world. I’ll tell you which ones are worth your time.",
    service: "Plan",
    colour: "#ffd65c",
  },
  {
    id: "build",
    problem: "I’m losing hours to the same boring job.",
    answer:
      "Copying, chasing, sorting, reporting. I’ll build something that does it for you.",
    service: "Build",
    colour: "#c7b5f5",
  },
  {
    id: "deploy",
    problem: "I want AI, but I don’t want to hand over my data.",
    answer:
      "Have your own. I’ll set up a small machine in your office, running AI that belongs to you.",
    service: "Deploy",
    colour: "#ff9a80",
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
            srcSet="/container-park-960.webp 960w, /container-park-1600.webp 1600w, /container-park-2400.webp 2400w"
            sizes="100vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/container-park-1600.jpg"
            alt="Rows of colourful shipping containers under festoon lights in Norwich"
            width={1600}
            height={1200}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_62%] sm:object-[50%_45%]"
          />
        </picture>
        {/* Navy wash so the headline reads over the sky */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#14223a_0%,rgba(20,34,58,0.62)_22%,rgba(20,34,58,0.5)_42%,rgba(20,34,58,0)_66%)]"
        />
        <div className="mx-auto max-w-[1200px] px-6 pt-11 pb-[clamp(170px,36vw,500px)] text-center">
          <h1 className="mx-auto max-w-[1020px] font-serif [text-shadow:0_2px_24px_rgba(12,22,38,0.55)] text-[clamp(38px,5.2vw,68px)] leading-[1.06] text-balance">
            Your team’s already using AI.{" "}
            <br className="hidden md:inline" />
            Let’s make it work for you.
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-xl text-balance [text-shadow:0_1px_14px_rgba(12,22,38,0.7)]">
            I’m Charlie, an AI consultant for small businesses. I’ll find
            where AI can save you time, set it up safely, and stick around
            when it breaks.
          </p>
          <div className="mt-7.5 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a
              href={BOOKING_URL}
            data-umami-event="Book a chat"
            data-umami-event-location="home hero"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sketch"
            >
              Book a free 30-minute chat
            </a>
            <a href="#whats-up" className="py-3 underline underline-offset-4">
              See what I do
            </a>
          </div>
        </div>
      </section>

      {/* So, what's up? */}
      <section
        id="whats-up"
        className="mx-auto max-w-[1200px] scroll-mt-6 px-6 pt-20 pb-22"
      >
        <div className="flex items-start gap-1.5">
          <h2 className={sectionHeading}>So, what’s up?</h2>
          <svg
            aria-hidden="true"
            width="70"
            height="64"
            viewBox="0 0 70 64"
            className="-mt-5 flex-none"
          >
            <path
              d="M8 4 L18 2 L16 34 L10 36Z M42 14 L50 22 L26 42 L22 38Z M62 42 L66 52 L30 54 L30 49Z"
              fill="#f2552f"
            />
          </svg>
        </div>
        <p className="mt-3.5 mb-8 text-xl">Tick whatever sounds familiar.</p>

        <ProblemPicker problems={problems} initiallyTicked={["review"]} />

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
      </section>

      {/* Recent work: hidden until a case study in lib/proof.ts is published */}
      <ProofSection />

      {/* Who's in the container? */}
      <section className="bg-lilac">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-16 gap-y-10 px-6 py-24">
          <Image
            src="/charlie.jpg"
            alt="Charlie Allen"
            width={480}
            height={480}
            className="aspect-square w-full max-w-[360px] flex-none object-cover"
          />
          <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start gap-5">
            <h2 className={sectionHeading}>Who’s in the container?</h2>
            <p className="text-xl">
              Me, Charlie. I think big tech isn’t the only answer for AI. It’s
              helped, but we’ve moved on. So now I build AI systems from a
              shipping container in Norwich and host them locally.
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
    </>
  );
}
