"use client";

import SectionCta from "./SectionCta";
import { capture } from "@/lib/posthog-client";

type Item = {
  q: string;
  a: React.ReactNode;
  highlight?: string;
};

// Real objections a Toronto homeowner has before submitting a landscaping
// quote form. Specific numbers, no fluff.
const items: Item[] = [
  {
    q: "What's this actually going to cost me?",
    highlight: "$4–35k",
    a: (
      <ul className="space-y-1.5">
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Front-yard refresh: <b>$4k–$8k</b>
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Full backyard transformation: <b>$15k–$35k</b>
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Maintenance plans from <b>$145/mo</b>
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Free fixed-price written quote in 24 hours.
        </li>
      </ul>
    ),
  },
  {
    q: "What if my plants die after install?",
    highlight: "1-yr warranty",
    a: (
      <ul className="space-y-1.5">
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          1-year plant-survival warranty on everything we install.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Free replacement for losses to disease, frost, or our error.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          You don't pay for the same plant twice.
        </li>
      </ul>
    ),
  },
  {
    q: "How fast can you start?",
    highlight: "7–10 days",
    a: (
      <ul className="space-y-1.5">
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Most projects: crew on-site within <b>7–10 days</b> of contract.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Storm / emergency damage: same week.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Spring rush (Mar–Apr): expect 2–4 weeks.
        </li>
      </ul>
    ),
  },
  {
    q: "Are you actually licensed and insured?",
    highlight: "$5M coverage",
    a: (
      <ul className="space-y-1.5">
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          <b>$5M general liability</b> + WSIB coverage.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Toronto-licensed contractor (T1234567).
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Documents emailed before the crew shows up — never after.
        </li>
      </ul>
    ),
  },
  {
    q: "What if I want to change the plan mid-project?",
    highlight: "First 2 free",
    a: (
      <ul className="space-y-1.5">
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          First <b>2 change orders are free</b>. Most jobs need fewer.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          After that: fixed change-order pricing — no surprise invoices.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Updated written quote every time — you sign before we proceed.
        </li>
      </ul>
    ),
  },
  {
    q: "Will you leave my place a mess?",
    highlight: "Daily clean-up",
    a: (
      <ul className="space-y-1.5">
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Crew tidies up <b>before leaving every day</b> — no piled debris.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Final walk-through with you before we collect final payment.
        </li>
        <li className="flex gap-2">
          <span className="text-[#1e8a3e]">•</span>
          Driveway / lawn damage from us? We fix it on our dime.
        </li>
      </ul>
    ),
  },
];

export default function Faq() {
  function handleToggle(e: React.SyntheticEvent<HTMLDetailsElement>) {
    const details = e.currentTarget;
    if (details.open) {
      const question = details.querySelector("h3")?.textContent ?? "";
      capture("faq_expanded", {
        question,
        page: typeof window !== "undefined" ? window.location.pathname : undefined,
      });
    }
  }

  return (
    <section className="bg-[#fafdfb] py-16">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
              The 6 questions everyone asks
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
              Answered <span className="text-[#1e8a3e]">straight</span>
            </h2>
          </div>
          <SectionCta />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item) => (
            <details
              key={item.q}
              onToggle={handleToggle}
              className="group rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-shadow open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold leading-snug text-[#1a1a1a]">
                    {item.q}
                  </h3>
                  {item.highlight && (
                    <span className="mt-2 inline-flex rounded-full bg-[#e8f5ec] px-3 py-1 text-xs font-bold text-[#1e8a3e]">
                      {item.highlight}
                    </span>
                  )}
                </div>
                <span
                  aria-hidden
                  className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#1e8a3e] text-[#1e8a3e] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-4 border-t border-black/5 pt-4 text-[15px] leading-relaxed text-[#1a1a1a]/80">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
