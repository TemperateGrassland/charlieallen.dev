import type { Metadata } from "next";
import Link from "next/link";
import { GITHUB, LINKEDIN } from "../lib/site";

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
        <h1 className="mt-6 text-4xl font-serif leading-[1.1] text-ink sm:text-5xl">
          Hello, I’m Charlie.
        </h1>

        <div className="mt-12 space-y-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>
            I started at Amazon when you still had to explain what AI was.
            Teaching Alexa that there’s more than one Paris took patience and
            many applied scientists & engineers.
          </p>
          <p>
            Things have moved on, and now generative AI is in everyone’s pocket. Building
            something new is the quick part. Getting it to work every day, on
            its own and safely, is where the effort goes now.
          </p>
          <p>
            That’s what I help with. You get the big tech perspective, but in a
            much more personal way. I try to use AI for good: to make things
            better, with a person still in control.
          </p>
          <p>
            My next bit of work was in cyber security, where I helped recover
            people’s data from a data centre that had been bombed. That’s when I
            properly understood what it means to do things safely, and to keep
            as much control as you can when so much is out of your hands.
          </p>
          <p>
            AI is on the rise, and like anything new, it can go either way. I
            like to think there’s a good movement growing around it, of people
            using it to make things better. Humans are resilient.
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

        {/* Working with me */}
        <div className="mt-16 border-t border-zinc-200 pt-16 dark:border-zinc-900">
          <h2 className="text-2xl font-serif text-ink">
            Working with me
          </h2>
          <div className="mt-6 space-y-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              These days I work from a shipping container in Norwich. I’ve built
              AI systems for clients in here, and my own GPU machine for running locally hosted AI that I control.
            </p>
            <p>
              I work with a few people at a time, mostly newer organisations
              that are thinking ahead and want to do this well. I’ll explain
              things as we go, so that by the end you can run it without me. And
              if you don’t need AI, I’ll tell you.
            </p>
            <p>
              If we sound like a good fit,{" "}
              <Link
                href="/contact"
                data-umami-event="Contact me"
                data-umami-event-location="about page"
                className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-50"
              >
                contact me
              </Link>
              , or come and see the container.
            </p>
          </div>
        </div>

        {/* Sign-off */}
        <div className="mt-16 border-t border-zinc-200 pt-16 dark:border-zinc-900">
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            You can also find me on{" "}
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
