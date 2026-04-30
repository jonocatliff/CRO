import SectionCta from "./SectionCta";

type Quote = {
  name: string;
  area: string;
  quote: string;
  highlight: string;
};

const quotes: Quote[] = [
  {
    name: "Sarah C.",
    area: "Etobicoke",
    highlight: "$2,800 under quoted",
    quote: "Three other landscapers quoted higher. These guys came in at $2,800 less and the work is better than I imagined.",
  },
  {
    name: "Mike T.",
    area: "Scarborough",
    highlight: "Booked-out by week 3",
    quote: "Booked them on a Friday. Crew was on-site the next Tuesday. Whole front-yard redesign done in 5 days.",
  },
  {
    name: "Aisha K.",
    area: "Mississauga",
    highlight: "Free re-cut after frost",
    quote: "When the late frost killed two of the new shrubs, they came back and replaced both at no cost. No questions.",
  },
  {
    name: "Jordan P.",
    area: "North York",
    highlight: "Same crew every visit",
    quote: "Four jobs in 18 months. Same crew every time, knows our yard, knows what we like. That continuity matters.",
  },
  {
    name: "Priya M.",
    area: "Liberty Village",
    highlight: "Native plants only",
    quote: "Asked for native plants — they actually delivered. Most landscapers I called pushed whatever was on sale.",
  },
  {
    name: "Tom B.",
    area: "Leslieville",
    highlight: "Quote in 24 hrs",
    quote: "Submitted the form Monday morning. On-site quote that afternoon. Job started Thursday. No chasing required.",
  },
  {
    name: "Maria S.",
    area: "The Junction",
    highlight: "Year-round plan",
    quote: "Their year-round plan is honestly worth it. Spring cleanup, summer mowing, fall leaves, winter snow. Zero stress.",
  },
  {
    name: "Dee R.",
    area: "Riverdale",
    highlight: "Heritage-tree certified",
    quote: "We needed an arborist for two heritage maples. They had a certified one on the team. City paperwork handled.",
  },
  {
    name: "Nico A.",
    area: "Beaches",
    highlight: "Tidy every day",
    quote: "Crew cleaned up every single day before leaving. Tools, debris, all gone. Yard looked like a worksite for zero days.",
  },
];

export default function WrittenTestimonials() {
  return (
    <section className="bg-[#fafdfb] py-16">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
              What clients say
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
              9 honest <span className="text-[#1e8a3e]">5-star</span> reviews
            </h2>
          </div>
          <SectionCta />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {quotes.map((q) => (
            <div
              key={q.name}
              className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 text-sm text-[#f59e0b]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="inline-flex w-fit rounded-full bg-[#e8f5ec] px-3 py-1 text-xs font-bold text-[#1e8a3e]">
                {q.highlight}
              </p>
              <p className="text-[15px] leading-relaxed text-[#1a1a1a]/80">
                "{q.quote}"
              </p>
              <div className="mt-auto pt-2 text-sm font-bold text-[#1a1a1a]">
                — {q.name},{" "}
                <span className="font-medium text-[#1a1a1a]/60">{q.area}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
