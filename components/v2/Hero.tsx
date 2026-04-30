import SectionCta from "./SectionCta";

export default function V2Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f5faf6] to-white">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-6 pb-14 pt-14 md:grid-cols-2 md:px-10 md:pb-20 md:pt-16">
        <div className="space-y-6">
          <p className="inline-block rounded-full bg-[#e8f5ec] px-4 py-1 text-sm font-semibold text-[#1e8a3e]">
            Toronto, ON · Licensed &amp; Insured
          </p>

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Toronto's
            <br />
            <span className="text-[#1e8a3e]">Landscaping</span>
            <br />
            Done Right
          </h1>

          <ul className="space-y-2 text-[16px] font-medium text-[#1a1a1a]/80">
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Free on-site quote in 24 hours</li>
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Full-yard design + install</li>
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Year-round maintenance plans</li>
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <SectionCta />
            <a
              href="tel:+11234567890"
              data-cta="phone"
              data-source="hero"
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#1e8a3e] bg-white px-6 py-[10px] text-sm font-bold text-[#1e8a3e] transition-colors hover:bg-[#1e8a3e] hover:text-white"
            >
              <span aria-hidden>📞</span>
              <span className="font-mono tracking-tight">(123) 456-7890</span>
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&h=700&fit=crop&q=80"
              alt="Toronto landscaping"
              className="h-[460px] w-full object-cover md:h-[520px]"
            />
          </div>
          <div className="absolute -bottom-6 left-6 flex gap-8 rounded-xl bg-white px-7 py-4 shadow-lg ring-1 ring-black/5">
            <div className="text-center">
              <div className="text-2xl font-extrabold text-[#1e8a3e]">500+</div>
              <div className="text-xs font-semibold text-[#1e8a3e]">Toronto Projects</div>
            </div>
            <div className="border-l border-black/10" />
            <div className="text-center">
              <div className="text-2xl font-extrabold text-[#1e8a3e]">4.9★</div>
              <div className="text-xs font-semibold text-[#1e8a3e]">Client Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
