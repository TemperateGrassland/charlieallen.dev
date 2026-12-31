import FooterCta from "./FooterCta";
import { EMAIL, GITHUB, LINKEDIN } from "../lib/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-[1200px] px-6 pt-22 pb-10 text-center">
        <FooterCta />

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-x-8 gap-y-3 text-left text-[15px] text-moon sm:flex-row">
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
