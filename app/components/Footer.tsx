import { BOOKING_URL, EMAIL, GITHUB, LINKEDIN } from "../lib/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-night text-white">
      {/* Get in touch */}
      <div className="mx-auto max-w-[1200px] px-6 pt-22 pb-10 text-center">
        <h2 className="mx-auto max-w-[820px] font-serif text-[clamp(36px,5vw,62px)] leading-[1.08] text-balance">
          Got a job you’d love to hand over?
        </h2>
        <p className="mx-auto mt-5 mb-8 max-w-xl text-xl">
          Tell me about it. Half an hour, no charge, no hard sell.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          <a
            href={BOOKING_URL}
            data-umami-event="Book a chat"
            data-umami-event-location="footer"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sketch"
          >
            Book a free chat
          </a>
          <a
            href={`mailto:${EMAIL}`}
            data-umami-event="Email"
            data-umami-event-location="footer"
            className="py-3 underline underline-offset-4">
            {EMAIL}
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col justify-between gap-x-8 gap-y-3 text-left text-[15px] text-moon sm:flex-row">
          <p>
            From a shipping container in Norwich. © {currentYear} Charlie
            Allen
          </p>
          <div className="flex gap-6">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${EMAIL}`}
              data-umami-event="Email"
              data-umami-event-location="footer links"
              className="hover:text-white"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
