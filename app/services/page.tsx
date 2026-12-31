import type { Metadata } from "next";
import { BOOKING_URL } from "../lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Three ways I help with AI: Review + Plan, Build + Deploy, and Maintain + Improve. Most people should start with Review + Plan.",
};

type Service = {
  name: string;
  body: string[];
  whatYouGet: string[];
  /** Shown after the list */
  after?: string;
  price: string;
};

const services: Service[] = [
  {
    name: "Review + Plan",
    body: [
      "I spend time with you and your team, look at the tools you already use and find the jobs that eat your week. My job is to make sure AI does something useful, every day, without anyone worrying about it. I want to put humans in the right place, not just in the loop: making sure it solves your problem and you know what the AI is doing, without having to tell it each time.",
      "Then we decide which tools your business should use, and agree how to use them without putting anyone’s information at risk. It takes one to two weeks, and you finish with a plan you can act on, with the costs and the savings worked out.",
    ],
    whatYouGet: [
      "A written report, in plain English",
      "What to fix first, and what to leave alone",
      "A step-by-step plan, with what it costs and what it should save you",
      "Which tools to use and what they’ll cost",
      "What’s safe to put into them, and what isn’t",
      "A one-page guide for your team",
      "A price for anything worth building",
    ],
    price: "Price on request",
  },
  {
    name: "Build + Deploy",
    body: [
      "I make a tool that does one job well. I work with the people who’ll use it, from the first sketch to the day it goes live. People use AI all day now at work, it’s normal, but there’s a skill in building AI that does the job for you.",
      "You choose where it runs: on a machine in your office, or in the cloud. I do both. Some businesses need their information to stay in the building. Others don’t want a machine to look after. I’ll show you what each one costs, who runs it and what it sees, and you decide.",
      "In your office, I call it AI in a Box: a small computer running open models, on hardware you own. It won’t do everything the big tools do, so I’ll show you what it’s good at before you spend anything.",
      "In the cloud, there’s no machine to buy or look after. It can run open models too, so your words don’t have to go to a big AI company.",
    ],
    whatYouGet: [
      "A scope and price agreed before I start",
      "Something tested on your real work",
      "Training and roll-out support",
      "Set-up in your office or in the cloud, whichever suits you",
    ],
    price: "Fixed quote",
  },
  {
    name: "Maintain + Improve",
    body: [
      "Going live isn’t the end of it. AI models get replaced, prices move and your work changes. On a retainer, I look after the tools I’ve built for you, and make them better once your team has used them for real.",
      "Small tweaks are included. If you want something bigger, I’ll write down what it involves and give you a quote before I start.",
    ],
    whatYouGet: [
      "On-call support when something goes wrong",
      "Regular patches and fixes",
      "Small improvements at no extra cost",
    ],
    after: "Got a tool someone else built? Ask me. I’ll take a look and tell you whether I can help.",
    price: "Retainer",
  },
];

export default function Services() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
          Services
        </p>
        <h1 className="mt-6 text-4xl font-serif leading-[1.1] text-ink sm:text-5xl">
          What I do.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Three things, and you don’t need all of them. Most people should start
          with Review + Plan, because it tells you whether the rest is worth
          doing.
        </p>

        <div className="mt-16 space-y-16">
          {services.map((service, index) => (
            <section key={service.name} className="flex gap-6">
              <span className="text-sm font-semibold tabular-nums text-zinc-400 dark:text-zinc-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h2 className="text-2xl font-serif text-ink">{service.name}</h2>

                <div className="mt-4 space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>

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

                {service.after && (
                  <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.after}
                  </p>
                )}

                <p className="mt-6 text-sm font-medium uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-500">
                  {service.price}
                </p>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-24 border-t border-zinc-200 pt-16 dark:border-zinc-900">
          <h2 className="text-2xl font-serif text-ink">
            Not sure where to start?
          </h2>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
            Start with Review + Plan. Book a free 30-minute chat and we’ll work
            out whether it’s worth it.
          </p>
          <a
            href={BOOKING_URL}
            data-umami-event="Book a chat"
            data-umami-event-location="services page"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 btn-sketch"
          >
            Book a free 30-minute chat
          </a>
        </div>
      </div>
    </div>
  );
}
