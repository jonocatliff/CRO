type Testimonial = {
  name: string;
  quote: string;
  avatar: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Brandon Torff",
    quote:
      "Lorem Ipsum available, but the majority have suffered. All the Lorem Ipsum erators on the Internet tend to repeat predefined. Lorem Ipsum available, but the majority have suffered.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80",
  },
  {
    name: "Gustavo Lipshutz",
    quote:
      "Lorem Ipsum available, but the majority have suffered. All the Lorem Ipsum erators on the Internet tend to repeat predefined. Lorem Ipsum available, but the majority have suffered.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80",
  },
  {
    name: "mondon Toriff",
    quote:
      "Lorem Ipsum available, but the majority have suffered. All the Lorem Ipsum erators on the Internet tend to repeat predefined. Lorem Ipsum available, but the majority have suffered.",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=100&h=100&fit=crop&q=80",
  },
];

export default function V1Testimonials() {
  return (
    <section
      className="relative bg-cover bg-center py-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(26,77,46,0.92), rgba(26,77,46,0.92)), url('https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1600&h=800&fit=crop&q=80')",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-12 px-6 md:grid-cols-[1fr_2fr] md:px-10">
        <div className="text-white">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Global Clients
            <br />
            Feedback
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-white/75">
            Lorem Ipsum available, but the majority have suffered. All the Lorem Ipsum erators on
            the Internet tend to repeat predefined.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-white p-6 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="text-sm font-bold text-[#1a1a1a]">{t.name}</div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#1a1a1a]/70">"{t.quote}"</p>
              <div className="mt-4 flex gap-1 text-[#1e8a3e]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel dots */}
      <div className="mt-10 flex justify-center gap-2">
        <span className="h-2 w-8 rounded-full bg-white" />
        <span className="h-2 w-2 rounded-full bg-white/40" />
        <span className="h-2 w-2 rounded-full bg-white/40" />
      </div>
    </section>
  );
}
