// Case studies and testimonials, in one place.
//
// Nothing here appears on the live site until you set `published: true`.
// While you run `npm run dev`, drafts DO show, with a "Draft" label, so you
// can see how they'll look. Anything in [square brackets] still needs filling in.

export const SHOW_DRAFTS = process.env.NODE_ENV === "development";

export type Testimonial = {
  quote: string;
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
    client: "A UK housing provider’s comms team",
    title: "The morning news round-up, done before the team logs on",
    summary:
      "A daily briefing of the housing stories that matter to them, picked out by AI running on my own hardware.",
    problem: [
      "Every morning, someone in the comms team went through news sites and trade press looking for stories about the sector, the organisation and the people it houses. It took [how long] a day, and things still slipped through.",
      "Off-the-shelf monitoring services were [too expensive / too noisy / not built for housing], and the team didn’t want their searches sitting on someone else’s platform.",
    ],
    built: [
      "A small tool that checks [31] housing news sources every morning, uses AI to pick out the stories that matter to this team, and sends a short digest to the channel they already use.",
      "The AI runs on open models on my own hardware in Norwich, with short, focused prompts, so it’s quick, cheap to run and nothing goes to a big AI company.",
      "It plays fair with publishers. Government sources get a proper summary. Trade and national press get the headline and a link, so the team reads the full story at the source.",
    ],
    results: [
      { figure: "[X hours]", label: "saved every week" },
      { figure: "[X]", label: "sources checked every morning" },
      { figure: "[e.g. 8am]", label: "briefing in the team’s chat, daily" },
    ],
    stack: [
      "Open AI models on local hardware",
      "Python",
      "Raspberry Pi",
      "WhatsApp and Discord delivery",
    ],
    testimonial: {
      quote:
        "[One specific line about what changed, e.g. a story they caught early or the time it saves]",
      name: "[Name]",
      role: "[Role], a UK housing provider",
      published: false,
    },
    published: false,
  },
];

/** True if this should render: published, or a draft while developing. */
export const isVisible = (item: { published: boolean }) =>
  item.published || SHOW_DRAFTS;

export const visibleCaseStudies = () => caseStudies.filter(isVisible);
