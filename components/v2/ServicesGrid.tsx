import SectionCta from "./SectionCta";

const services = [
  {
    title: "Landscaping",
    bullets: ["Full-yard design", "Sod, mulch, hardscape"],
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 48 V 30" />
        <path d="M32 30 C 22 28 16 18 18 8 C 28 10 34 20 32 30 Z" />
        <path d="M32 30 C 42 28 48 18 46 8 C 36 10 30 20 32 30 Z" />
        <path d="M22 48 H 42 L 40 56 H 24 Z" />
      </svg>
    ),
    highlight: true,
  },
  {
    title: "Plants & Trees",
    bullets: ["Native species", "Drought-tolerant"],
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 50 V 30" />
        <path d="M32 30 C 28 22 18 22 14 30 C 22 34 30 32 32 30 Z" />
        <path d="M32 30 C 36 22 46 22 50 30 C 42 34 34 32 32 30 Z" />
        <path d="M16 56 H 48" />
      </svg>
    ),
  },
  {
    title: "Lawn Care",
    bullets: ["Weekly mowing", "Aeration & feed"],
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 36 H 50 L 46 56 H 18 Z" />
        <path d="M28 36 V 26 C 28 22 36 22 36 26 V 36" />
        <path d="M32 22 V 12" />
        <path d="M28 14 L 32 10 L 36 14" />
      </svg>
    ),
  },
  {
    title: "Snow Removal",
    bullets: ["Driveway + walkway", "24/7 storm response"],
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 50 V 30" />
        <path d="M48 50 V 30" />
        <path d="M16 30 H 48" />
        <path d="M22 30 V 22" />
        <path d="M42 30 V 12" />
        <path d="M42 12 L 38 16" />
        <path d="M42 12 L 46 16" />
        <path d="M12 56 H 52" />
      </svg>
    ),
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-[#fafdfb] py-16">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
              What we do
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
              Four core <span className="text-[#1e8a3e]">services</span>
            </h2>
          </div>
          <SectionCta />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              className={`rounded-xl border p-7 transition-colors ${
                s.highlight
                  ? "border-[#1e8a3e] bg-[#1e8a3e] text-white"
                  : "border-black/10 bg-white text-[#1a1a1a] hover:border-[#1e8a3e]"
              }`}
            >
              <div className={s.highlight ? "text-white" : "text-[#1e8a3e]"}>{s.icon}</div>
              <h3 className={`mt-5 text-xl font-extrabold ${s.highlight ? "text-white" : "text-[#1a1a1a]"}`}>
                {s.title}
              </h3>
              <ul className={`mt-3 space-y-1 text-sm ${s.highlight ? "text-white/85" : "text-[#1a1a1a]/70"}`}>
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-1.5">
                    <span className={s.highlight ? "text-white" : "text-[#1e8a3e]"}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
