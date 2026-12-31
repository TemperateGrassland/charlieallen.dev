import type { Metadata } from "next";
import { BOOKING_URL, CONTACT_FORM_URL, EMAIL } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact me",
  description:
    "Book a call, tell me your problem or just send me an email. I’m Charlie, and I work from a shipping container in Norwich.",
};

const options = [
  {
    name: "Book a call",
    body: "A 30-minute chat about the problems you’ve got right now, or what you’d like to explore with AI.",
    action: "Pick a time",
    href: BOOKING_URL,
    event: "Book a chat",
    colour: "bg-sun",
  },
  {
    name: "Tell me your problem",
    body: "Fill in a short form with a bit more detail about what you’d like from me. I’ll reply within one working day.",
    action: "Fill in the form",
    href: CONTACT_FORM_URL,
    event: "Open contact form",
    colour: "bg-mint",
  },
  {
    name: "Just send me an email",
    body: "Don’t change what’s not broken.",
    action: EMAIL,
    href: `mailto:${EMAIL}`,
    event: "Email",
    colour: "bg-lilac",
  },
];

export default function Contact() {
  return (
    <>
      <header className="bg-night text-white">
        <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-20">
          <h1 className="font-serif text-[clamp(40px,6.2vw,80px)] leading-[1.04] text-balance">
            How would you like to talk?
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <ul className="grid gap-4 md:grid-cols-3">
          {options.map((option) => {
            const external = option.href.startsWith("https:");
            return (
              <li key={option.name}>
                <a
                  href={option.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  data-umami-event={option.event}
                  data-umami-event-location="contact page"
                  className={`group flex h-full flex-col p-8 no-underline ${option.colour}`}
                >
                  <h2 className="font-serif text-[30px] leading-[1.1]">
                    {option.name}
                  </h2>
                  <p className="mt-4 mb-10 text-xl">{option.body}</p>
                  <span className="mt-auto font-bold underline underline-offset-4 group-hover:decoration-2">
                    {option.action}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
