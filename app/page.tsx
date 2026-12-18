import Link from "next/link";
import Image from "next/image";
import { BOOKING_URL } from "./lib/site";

const problems = [
  {
    problem: "We all use ChatGPT. Nobody’s talked about it.",
    answer:
      "Client details are going in and nobody’s set any rules. I’ll find out what’s being used and help you make it safe.",
    service: "Review",
  },
  {
    problem: "I know it could help. I don’t know where to start.",
    answer:
      "There’s a new tool every week and they all promise the world. I’ll tell you which ones are worth your time.",
    service: "Plan",
  },
  {
    problem: "I’m losing hours to the same boring job.",
    answer:
      "Copying, chasing, sorting, reporting. I’ll build something that does it for you.",
    service: "Build",
  },
  {
    problem: "I want AI, but I don’t want to hand over my data.",
    answer:
      "Have your own. I’ll set up a small machine in your office, running AI that belongs to you.",
    service: "Deploy",
  },
];

const employers = [
  { company: "Amazon", team: "Alexa AI team" },
  { company: "bet365", team: "Innovation team" },
  { company: "Darktrace", team: "Platform team" },
];

export default function Home() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      {/* Hero */}
      <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-24 sm:py-32">
        <div className="flex items-center gap-4">
          <Image
            src="/charlie.jpg"
            alt="Charlie Allen"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
            priority
          />
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
            Charlie Allen
          </p>
        </div>

        <h1 className="mt-8 text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl md:text-6xl">
          Building and shipping AI.
        </h1>

        <div className="mt-8 max-w-2xl space-y-6">
          <p className="text-xl leading-relaxed text-zinc-700 dark:text-zinc-300">
            I’m Charlie. I help small businesses, start-ups and contractors
            build AI safely. No enterprise price tag. No corporate waffle.
          </p>
        </div>

        <div className="mt-10">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-7 py-3 text-base font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Book a free 30-minute chat
          </a>
        </div>
      </section>

      {/* So, what's up? */}
      <section className="border-t border-zinc-200 dark:border-zinc-900">
        <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            So, what’s up?
          </h2>

          <div className="mt-14 space-y-12">
            {problems.map((item) => (
              <div key={item.service} className="border-l-2 border-zinc-200 pl-6 dark:border-zinc-800">
                <p className="text-xl font-medium leading-relaxed text-zinc-900 dark:text-zinc-50">
                  “{item.problem}”
                </p>
                <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.answer}
                </p>
                <p className="mt-4 text-sm font-medium uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-500">
                  {item.service}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-zinc-200 pt-10 dark:border-zinc-900">
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              None of these? Tell me what’s bugging you.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-7 py-3 text-base font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Talk it through, free
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-2 py-3 text-base font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              >
                What’s involved? →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who's in the container? */}
      <section className="border-t border-zinc-200 dark:border-zinc-900">
        <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Who’s in the container?
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Me, Charlie. I think big tech isn’t the only answer for AI. It’s
            helped, but we’ve moved on. So now I build AI systems from a shipping
            container in Norwich and host them locally.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center text-base font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
          >
            Get to know me →
          </Link>

          <div className="mt-16 border-t border-zinc-200 pt-10 dark:border-zinc-900">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
              Before the container
            </p>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              You might remember me from:
            </p>
            <ul className="mt-6 space-y-3">
              {employers.map((employer) => (
                <li
                  key={employer.company}
                  className="flex items-baseline gap-3 text-lg text-zinc-700 dark:text-zinc-300"
                >
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {employer.company}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-500">
                    {employer.team}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
