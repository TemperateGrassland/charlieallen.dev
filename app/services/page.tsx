import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_URL } from "../lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Three ways I help with AI: Review + Plan, Build + Deploy, and Maintain + Improve. Most people should start with Review + Plan.",
};

type Service = {
  name: string;
  /** One-line summary, shown in bold under the name */
  lead?: string;
  body: string[];
  whatYouGet: string[];
  /** Shown after the list */
  after?: string;
  /** Link to a case study, shown after the list */
  example?: { intro: string; label: string; href: string };
  price: string;
};

const services: Service[] = [
  {
    name: "Review + Plan",
    lead: "I spend time with you and your team.",
    body: [
      "I review the tools you already use and find the jobs that eat your week. I want to put humans in the right place, not just in the loop: making sure it solves your problem and you know what the AI is doing, without having to tell it each time.",
      "Then we decide which tools your business should use, and agree how to use them without putting anyone’s information at risk. It takes one to two weeks, and you finish with a plan you can act on, with the costs and the savings worked out.",
    ],
    whatYouGet: [
      "A written report, in plain English",
      "A one-page guide for your team",
      "A price for anything worth building",
    ],
    price: "Price on request",
  },
  {
    name: "Build + Deploy",
    lead: "I build AI systems around the way you work.",
    body: [
      "Off-the-shelf tools are made for everyone, so you end up changing how you work to suit them. I do it the other way round. I spend time with the people who’ll use it, find out what’s slowing them down, and build something that fixes it.",
      "It might be one small tool that saves everyone an hour a day, or a bigger system that runs on its own. Either way, I’ll keep it as simple as I can, because simple costs less to build and less to run.",
      "When it’s ready, it can run on a computer in your office or in the cloud. I’ll explain what each one costs and where your information goes, and you choose.",
    ],
    whatYouGet: [
      "Something built for you, and tested with the people who’ll use it",
      "A scope and price agreed before I start",
      "Training and support while your team gets used to it",
    ],
    example: {
      intro: "See one I built earlier",
      label: "the morning news round-up",
      href: "/work/media-monitoring",
    },
    price: "Fixed quote",
  },
  {
    name: "Maintain + Improve",
    lead: "I look after the tools I’ve built for you, and make them better once your team has used them.",
    body: [
      "Going live isn’t the end of it. AI models get replaced, prices move and your work changes.",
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
          I help people get the most out of AI. That starts with understanding what’s not working now, what ideas you’ve got, and the safest way to make things better, not just faster.
          There are three ways we can do that, depending on where you are.
        </p>

        <div className="mt-16 space-y-16">
          {services.map((service, index) => (
            <section key={service.name} className="flex gap-6">
              <span className="text-sm font-semibold tabular-nums text-zinc-400 dark:text-zinc-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h2 className="text-2xl font-serif text-ink">{service.name}</h2>

                {service.lead && (
                  <p className="mt-4 text-lg font-semibold leading-relaxed text-ink">
                    {service.lead}
                  </p>
                )}

                <div className="mt-4 space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>

                <h3 className="mt-8 text-lg font-semibold text-ink">
                  What you get
                </h3>
                <ul className="mt-4 space-y-3">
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

                {service.example && (
                  <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.example.intro}{" "}
                    <span aria-hidden="true">→</span>{" "}
                    <Link
                      href={service.example.href}
                      data-umami-event="Open case study"
                      data-umami-event-location="services page"
                      className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-50"
                    >
                      {service.example.label}
                    </Link>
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
