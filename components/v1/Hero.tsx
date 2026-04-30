export default function V1Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
        {/* Left copy */}
        <div className="space-y-7">
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            The Easiest Way
            <br />
            To Make Healthy
            <br />
            Life By <span className="text-[#1e8a3e]">Garden</span>
          </h1>

          <p className="max-w-[480px] text-[15px] leading-relaxed text-[#1a1a1a]/65">
            There is no one "best" font for e-learning as it can vary on a number of factors,
            including the content being presented, the target. There is no one "best" font for
            e-learning as
          </p>

          <div className="flex flex-wrap gap-3">
            <button className="rounded-md border-2 border-[#1e8a3e] px-7 py-3 text-sm font-semibold text-[#1e8a3e] transition-colors hover:bg-[#1e8a3e] hover:text-white">
              Explore More
            </button>
            <button className="rounded-md bg-[#1e8a3e] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176d31]">
              Shop Now
            </button>
          </div>
        </div>

        {/* Right image collage */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-1 row-span-2 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=900&fit=crop&q=80"
                alt="Watering plants"
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&h=400&fit=crop&q=80"
                alt="Greenhouse"
                className="h-[200px] w-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&h=400&fit=crop&q=80"
                alt="Hands holding seedling"
                className="h-[200px] w-full object-cover"
              />
            </div>
          </div>

          {/* Stats card */}
          <div className="absolute -bottom-6 left-6 flex gap-8 rounded-xl bg-white px-8 py-5 shadow-lg ring-1 ring-black/5">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#1e8a3e]">736+</div>
              <div className="text-xs font-medium text-[#1e8a3e]">Product Delivery</div>
            </div>
            <div className="border-l border-black/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-[#1e8a3e]">5+</div>
              <div className="text-xs font-medium text-[#1e8a3e]">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
