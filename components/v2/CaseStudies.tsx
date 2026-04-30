import SectionCta from "./SectionCta";

type Case = {
  client: string;
  area: string;
  scope: string;
  metrics: { label: string; before: string; after: string }[];
  before: string;
  after: string;
};

const cases: Case[] = [
  {
    client: "Maplewood Estates",
    area: "Etobicoke",
    scope: "Full front-yard redesign · 3,800 sq ft · 6 weeks",
    metrics: [
      { label: "Curb appeal", before: "Tired sod, overgrown shrubs", after: "Native garden bed + walkway" },
      { label: "Maintenance hrs / mo", before: "12 hrs", after: "2 hrs" },
      { label: "Home appraisal lift", before: "—", after: "+$48k" },
    ],
    before:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80",
  },
  {
    client: "Bayside Roofing HQ",
    area: "Scarborough",
    scope: "Commercial frontage + entry · 2,200 sq ft · 4 weeks",
    metrics: [
      { label: "Foot-traffic increase", before: "—", after: "+38%" },
      { label: "Tenant retention", before: "84%", after: "100%" },
      { label: "Annual upkeep cost", before: "$14k", after: "$5k" },
    ],
    before:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&h=600&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=800&h=600&fit=crop&q=80",
  },
];

export default function CaseStudies() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
              Case studies
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
              Before &amp; after — <span className="text-[#1e8a3e]">receipts attached</span>
            </h2>
          </div>
          <SectionCta />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {cases.map((c) => (
            <article
              key={c.client}
              className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
            >
              {/* Before / After image pair */}
              <div className="grid grid-cols-2">
                <div className="relative">
                  <img src={c.before} alt={`${c.client} before`} className="h-56 w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">
                    Before
                  </span>
                </div>
                <div className="relative">
                  <img src={c.after} alt={`${c.client} after`} className="h-56 w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded bg-[#1e8a3e] px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">
                    After
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-[#1a1a1a]">{c.client}</h3>
                <p className="mt-1 text-sm font-medium text-[#1a1a1a]/55">
                  {c.area} · {c.scope}
                </p>

                <ul className="mt-5 space-y-2">
                  {c.metrics.map((m) => (
                    <li
                      key={m.label}
                      className="flex items-center justify-between rounded-lg border border-black/5 bg-[#fafdfb] px-3 py-2 text-sm"
                    >
                      <span className="font-semibold text-[#1a1a1a]/70">{m.label}</span>
                      <span className="text-[#1a1a1a]/50 line-through">{m.before}</span>
                      <span className="font-extrabold text-[#1e8a3e]">{m.after}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
