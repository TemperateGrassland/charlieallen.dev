import type { Metadata } from "next";
import { BOOKING_URL, GITHUB, LINKEDIN } from "../lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Amazon Alexa, bet365 and Darktrace, now building AI for small businesses from a shipping container in Norwich.",
};

const employers = [
  { company: "Amazon", team: "Alexa AI team" },
  { company: "bet365", team: "Innovation team" },
  { company: "Darktrace", team: "Platform team" },
];

export default function About() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
          About
        </p>
        <h1 className="mt-6 text-4xl font-serif font-normal leading-[1.1] text-ink sm:text-5xl">
          Hello, I’m Charlie.
        </h1>

        <div className="mt-12 space-y-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>
            I was at Amazon when you still had to explain to people what AI was.
            I worked on Alexa. Serious money was going into machine learning and
            language models, and I got to see how it all gets made, including how
            much of it depends on people checking data by hand.
          </p>
          <p>
            Next I had a few months at bet365, teaching a computer to watch video
            games and keep score. Then Darktrace, a cyber security company, where
            my job was keeping things running. When a whole cloud region went
            down, I led the work to get customers’ data back. You never feel the
            same about backups after that.
          </p>
        </div>

        {/* Credentials */}
        <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-900">
          <ul className="space-y-3">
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

        {/* What I took from all that */}
        <div className="mt-16 border-t border-zinc-200 pt-16 dark:border-zinc-900">
          <h2 className="text-2xl font-serif font-normal text-ink">
            What I took from all that
          </h2>
          <div className="mt-6 space-y-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              Getting AI to do something clever is the easy bit nowadays, more of
              us know how to do it. Getting it to do something useful, every day,
              without anyone worrying about it, is the job.
            </p>
            <p>
              Large companies have whole teams for that. Most small businesses
              have one person who’s “good with AI” and already has a full-time
              job. I’d like to be who that person rings.
            </p>
          </div>
        </div>

        {/* Sign-off */}
        <div className="mt-16 border-t border-zinc-200 pt-16 dark:border-zinc-900">
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            If any of this sounds like someone you’d get on with,{" "}
            <a
              href={BOOKING_URL}
            data-umami-event="Book a chat"
            data-umami-event-location="about page"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-50"
            >
              book a chat
            </a>
            . You can also find me on{" "}
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-50"
            >
              LinkedIn
            </a>{" "}
            and{" "}
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-50"
            >
              GitHub
            </a>
            .
          </p>
          <p className="mt-8 text-xl text-zinc-900 dark:text-zinc-50">Charlie</p>
        </div>
      </div>
    </div>
  );
}
