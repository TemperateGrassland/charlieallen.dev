// Case studies and testimonials, in one place.
//
// Nothing here appears on the live site until you set `published: true`.
// While you run `npm run dev`, drafts DO show, with a "Draft" label, so you
// can see how they'll look. Anything in [square brackets] still needs filling in.

export const SHOW_DRAFTS = process.env.NODE_ENV === "development";

export type Testimonial = {
  /** Short version, for the home page */
  quote: string;
  /** Longer version for the case study page, one string per paragraph */
  fullQuote?: string[];
  name: string;
  /** Role and organisation, e.g. "Head of Comms, a UK housing provider" */
  role: string;
  published: boolean;
};

export type CaseStudy = {
  slug: string;
  /** Who it was for. Keep it anonymous until the client agrees to be named. */
  client: string;
  title: string;
  /** One line for the card on the home page */
  summary: string;
  problem: string[];
  built: string[];
  /** Short, concrete results. Numbers beat adjectives. */
  results: { figure: string; label: string }[];
  /** Plain-English list of what it runs on */
  stack: string[];
  testimonial?: Testimonial;
  published: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "media-monitoring",
    client: "A comms team of one, with a lot of demand",
    title: "The morning news round-up, done by 8.30",
    summary:
      "A daily email that tells the exec and board what’s being said about their sector, their competitors and them. It used to be a job for one busy person. Now it’s automatically sent to their inbox every morning.",
    problem: [
      "When you’re the whole comms team, you do the strategy, keep everyone inside the organisation up to date, and read the news before anyone asks you about it.",
      "That last one took around 25 minutes every morning, going through news sites and trade press, and things still slipped through. Off-the-shelf services were expensive, noisy and not built for housing.",
    ],
    built: [
      "A tool that checks 31 news sources every morning and picks out what matters. It puts the stories in order, based on the publications they rate and the topics in their business strategy, then sends one short email straight to the exec and board.",
      "If the organisation is named in a story, it’s marked as a media mention. If one of their products makes the headline, it gets a special mention, so nobody misses it.",
      "It learns as it goes. When the team tells it what was useful and what wasn’t, the next round-up gets better.",
      "It runs on open source AI models, so it’s quick, cheap to run, and nothing goes to a big AI company. It plays fair with publishers too. Government news gets a proper summary. For everything else, you get the headline and a link to read it at the source.",
    ],
    results: [
      { figure: "2 hours", label: "saved every week" },
      { figure: "31", label: "sources checked every morning" },
      { figure: "8.30am", label: "in the inbox, every day" },
    ],
    stack: ["Open source AI models", "Secure cloud hosting", "Email delivery"],
    testimonial: {
      quote:
        "We knew there must be a way for AI to do our morning news round-up, but we didn’t know how to build something safe that would run on its own. Charlie took the time to understand exactly what we needed and how AI could actually help, then built us something totally bespoke.",
      fullQuote: [
        "We knew there must be a way for AI to do our morning news round-up, but we didn’t know how to build it safely. Charlie took a lot of time to understand exactly what we needed and how AI could actually help, then built it around us.",
        "Now it works on its own. It finds the news that matters to us and sends it straight to the people who need it. It learns as it goes too, which was a big point for us, so it stays relevant.",
      ],
      name: "Molly",
      role: "Head of Communications & Engagement, a UK housing provider",
      published: true,
    },
    published: true,
  },
];

/** True if this should render: published, or a draft while developing. */
export const isVisible = (item: { published: boolean }) =>
  item.published || SHOW_DRAFTS;

export const visibleCaseStudies = () => caseStudies.filter(isVisible);
