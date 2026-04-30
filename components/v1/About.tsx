export default function V1About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        {/* Image collage */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop&q=80"
              alt="Hands planting seedling"
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 h-44 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-xl md:-right-12 md:h-56 md:w-56">
            <img
              src="https://images.unsplash.com/photo-1543158266-0066955047b1?w=400&h=400&fit=crop&q=80"
              alt="Fresh produce close up"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
            About Organic Gardening
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Perfect <span className="text-[#1e8a3e]">Gardening</span> The Result
            <br />
            Of Nature
          </h2>
          <p className="text-[15px] leading-relaxed text-[#1a1a1a]/65">
            Lorem ipsum dolor sit amet consectetur. Iaculis facilisi proin eget donec tortor at
            lectus. Gravida adipiscing id ornare amet velit eget interdum arcu. Quam aliquam nisi
            condimentum suspendisse orci. Orci molestie risus fusce aliquet nibh arcu sed lectus.
            Ultrices magnis pellentesque
          </p>
          <button className="mt-3 rounded-md bg-[#1e8a3e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176d31]">
            Learn more
          </button>
        </div>
      </div>
    </section>
  );
}
