import SectionCta from "./SectionCta";

type Post = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  day: string;
  month: string;
};

const posts: Post[] = [
  {
    category: "Toronto",
    title: "Best native shrubs for Etobicoke clay soil",
    excerpt: "Three picks that thrive in heavy clay without expensive amendments.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop&q=80",
    day: "12",
    month: "Feb",
  },
  {
    category: "Maintenance",
    title: "When to aerate your lawn (and when not to)",
    excerpt: "Spring vs fall in the GTA — and the one mistake to avoid.",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=500&fit=crop&q=80",
    day: "24",
    month: "Mar",
  },
  {
    category: "Design",
    title: "5 backyard layouts that add resale value",
    excerpt: "Real before/after appraisals from our 2024 Toronto projects.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=500&fit=crop&q=80",
    day: "30",
    month: "Mar",
  },
];

export default function BlogStrip() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
              Guides &amp; tricks
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
              Toronto-specific <span className="text-[#1e8a3e]">tips</span>
            </h2>
          </div>
          <SectionCta />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-2xl border border-black/5 bg-white">
              <div className="relative">
                <img src={p.image} alt={p.title} className="h-48 w-full object-cover" />
                <div className="absolute right-3 top-3 flex h-12 w-12 flex-col items-center justify-center rounded-md bg-[#1e8a3e] text-white shadow-md">
                  <span className="text-base font-bold leading-none">{p.day}</span>
                  <span className="text-[9px] font-medium uppercase tracking-wide">{p.month}</span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#1e8a3e]">
                  {p.category}
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#1a1a1a]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]/65">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
