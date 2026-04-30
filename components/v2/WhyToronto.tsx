import SectionCta from "./SectionCta";

export default function WhyToronto() {
  return (
    <section className="py-16">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        <div className="overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=900&h=700&fit=crop&q=80"
            alt="Toronto landscaping"
            className="h-[380px] w-full object-cover"
          />
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
            Local experts
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Built for <span className="text-[#1e8a3e]">Toronto</span> yards
          </h2>

          <ul className="space-y-2 text-[16px] font-medium text-[#1a1a1a]/85">
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Licensed &amp; insured Toronto crew</li>
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Free on-site consultation</li>
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Native plant specialists</li>
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Year-round maintenance plans</li>
          </ul>

          <div className="pt-2">
            <SectionCta />
          </div>
        </div>
      </div>
    </section>
  );
}
