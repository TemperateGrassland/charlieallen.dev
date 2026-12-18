import type { Metadata } from "next";
import { BOOKING_URL } from "../lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Four ways I help with AI: Review, Plan, Build and Deploy. Most people should start with a Review.",
};

type Service = {
  name: string;
  tagline?: string;
  body: string[];
  whatYouGet?: string[];
  price: string;
};

const services: Service[] = [
  {
    name: "Review",
    body: [
      "I spend time with you and your team, look at the tools you already use and find the jobs that eat your week. My job is to make sure AI does something useful, every day, without anyone worrying about it. I want to put humans in the right place, not just in the loop: making sure it solves your problem and you know what the AI is doing, without having to tell it each time.",
    ],
    whatYouGet: [
      "A short written report, in plain English",
      "What to fix first, and what to leave alone",
      "A price for anything worth building",
    ],
    price: "Price on request",
  },
  {
    name: "Plan",
    body: [
      "We decide which tools your business should use, and agree how to use them without putting anyone’s information at risk.",
    ],
    whatYouGet: [
      "Which tools to use and what they’ll cost",
      "What’s safe to put into them, and what isn’t",
      "A one-page guide for your team",
    ],
    price: "Price on request",
  },
  {
    name: "Build",
    body: [
      "I make a tool that does one job well. I work with the people who’ll use it, from the first sketch to the day it goes live. People use AI all day now at work, it’s normal, but there’s a skill in building AI that does the job for you.",
    ],
    whatYouGet: [
      "A scope and price agreed before I start",
      "Something tested on your real work",
      "Training and roll-out support",
    ],
    price: "Fixed quote",
  },
  {
    name: "Deploy",
    tagline: "AI in a Box",
    body: [
      "A small computer in your office, running AI that you own. I’ll help you choose it, set it up, test it and show you how to use it. It won’t do everything the big tools do, so I’ll show you what it’s good at before you spend anything.",
      "Most AI tools send your words to a data centre owned by a giant company. For plenty of everyday jobs, you don’t need that. So I built my own AI server, running open models on hardware I own. It’s small, it works, and I’m building it up. If a job can run on a machine near you, that’s where I’ll start. If it needs a bigger model, I’ll tell you which, who runs it and what it sees.",
    ],
    price: "Quoted after a Review",
  },
];

export default function Services() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
          Services
        </p>
        <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          What I do.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Four things, and you don’t need all of them. Most people should start
          with the Review, because it tells you whether the rest is worth doing.
        </p>

        <div className="mt-16 space-y-16">
          {services.map((service, index) => (
            <section key={service.name} className="flex gap-6">
              <span className="text-sm font-semibold tabular-nums text-zinc-400 dark:text-zinc-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {service.name}
                  </h2>
                  {service.tagline && (
                    <span className="text-sm font-medium uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-500">
                      {service.tagline}
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>

                {service.whatYouGet && (
                  <ul className="mt-6 space-y-3">
                    {service.whatYouGet.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-6 text-sm font-medium uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-500">
                  {service.price}
                </p>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-24 border-t border-zinc-200 pt-16 dark:border-zinc-900">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Not sure where to start?
          </h2>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
            Start with a Review. Book a free 30-minute chat and we’ll work out
            whether it’s worth it.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-zinc-900 px-7 py-3 text-base font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Book a free 30-minute chat
          </a>
        </div>
      </div>
    </div>
  );
}
