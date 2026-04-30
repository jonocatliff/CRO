import V1Services from "@/components/v1/Services";
import V1Testimonials from "@/components/v1/Testimonials";
import V1BlogSection from "@/components/v1/BlogSection";

export const metadata = {
  title: "Landscaping Services Toronto | MGarden",
  description:
    "Professional landscaping services in Toronto. Garden design, plant care, lawn maintenance, and more.",
};

export default function LandscapingTorontoPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
          <div className="space-y-7">
            <p className="inline-block rounded-full bg-[#e8f5ec] px-4 py-1 text-sm font-semibold text-[#1e8a3e]">
              Toronto, ON
            </p>
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Landscaping Services
              <br />
              In <span className="text-[#1e8a3e]">Toronto</span>
            </h1>
            <p className="max-w-[480px] text-[15px] leading-relaxed text-[#1a1a1a]/65">
              From garden design to lawn maintenance, our Toronto-based team delivers professional
              landscaping services across the GTA. Lorem ipsum dolor sit amet consectetur.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-md border-2 border-[#1e8a3e] px-7 py-3 text-sm font-semibold text-[#1e8a3e] transition-colors hover:bg-[#1e8a3e] hover:text-white">
                Learn More
              </button>
              <button className="rounded-md bg-[#1e8a3e] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176d31]">
                Contact Us
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&h=700&fit=crop&q=80"
                alt="Toronto landscaping project"
                className="h-[520px] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 flex gap-8 rounded-xl bg-white px-8 py-5 shadow-lg ring-1 ring-black/5">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1e8a3e]">500+</div>
                <div className="text-xs font-medium text-[#1e8a3e]">Toronto Projects</div>
              </div>
              <div className="border-l border-black/10" />
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1e8a3e]">4.9★</div>
                <div className="text-xs font-medium text-[#1e8a3e]">Client Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Toronto block */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 md:grid-cols-2 md:px-10">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop&q=80"
              alt="Toronto garden"
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
              Toronto's Trusted Landscapers
            </p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Local Experts For Every <span className="text-[#1e8a3e]">Toronto</span> Garden
            </h2>
            <p className="text-[15px] leading-relaxed text-[#1a1a1a]/65">
              Our Toronto-based team understands the local climate, soil conditions, and plants
              that thrive in the GTA. From front-yard redesigns in Etobicoke to backyard retreats
              in Scarborough, we've worked across every neighborhood.
            </p>
            <ul className="space-y-2 text-sm text-[#1a1a1a]/75">
              <li>✓ Licensed and insured Toronto landscapers</li>
              <li>✓ Free on-site consultation</li>
              <li>✓ Native plant specialists</li>
              <li>✓ Year-round maintenance plans</li>
            </ul>
            <button className="mt-3 rounded-md bg-[#1e8a3e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176d31]">
              Get a Free Quote
            </button>
          </div>
        </div>
      </section>

      {/* Reuse services + testimonials + blog from home */}
      <V1Services />
      <V1Testimonials />
      <V1BlogSection />
    </>
  );
}
