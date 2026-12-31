"use client";

import { useState } from "react";

// Set by the Umami script in layout.tsx; missing if it's blocked or not loaded.
declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

export type Problem = {
  id: string;
  problem: string;
  answer: string;
  service: string;
  /** Background colour of the row when it's ticked */
  colour: string;
};

function listNames(names: string[]) {
  if (names.length < 2) return names[0];
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export default function ProblemPicker({
  problems,
  initiallyTicked = [],
}: {
  problems: Problem[];
  initiallyTicked?: string[];
}) {
  const [ticked, setTicked] = useState<Set<string>>(
    () => new Set(initiallyTicked),
  );

  const toggle = (id: string) => {
    const item = problems.find((p) => p.id === id);
    if (item && !ticked.has(id)) {
      window.umami?.track("Tick a problem", { service: item.service });
    }
    setTicked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Two problems can lead to the same service, so name each service once.
  const picked = [
    ...new Set(problems.filter((p) => ticked.has(p.id)).map((p) => p.service)),
  ];

  return (
    <>
      <div className="flex flex-col gap-2.5">
        {problems.map((item) => {
          const on = ticked.has(item.id);
          return (
            <label
              key={item.id}
              className="flex cursor-pointer flex-wrap items-start gap-x-7 gap-y-3 px-7 py-6.5 transition-colors"
              style={{ background: on ? item.colour : "var(--color-paper)" }}
            >
              <span className="relative size-[34px] flex-none">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggle(item.id)}
                  className="m-0 size-[34px] cursor-pointer appearance-none rounded-[5px_8px_4px_9px] border-[3px] border-ink bg-white"
                />
                {on && (
                  <svg
                    aria-hidden="true"
                    width="46"
                    height="46"
                    viewBox="0 0 46 46"
                    className="pointer-events-none absolute -top-[11px] left-0"
                  >
                    <path
                      d="M7 25 C11 28 14 33 17 38 C23 24 31 13 43 4"
                      fill="none"
                      stroke="#15171c"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="min-w-0 flex-[1_1_250px] font-serif text-[25px] leading-[1.2]">
                “{item.problem}”
              </span>
              <span className="min-w-0 flex-[1_1_250px]">{item.answer}</span>
              <span className="flex-[0_0_150px] text-[19px] font-bold whitespace-nowrap">
                {item.service}
              </span>
            </label>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-8 font-serif text-[30px] leading-[1.2]"
      >
        {picked.length
          ? `Sounds like ${listNames(picked)}.`
          : "None of these? Tell me what’s bugging you."}
      </p>
    </>
  );
}
