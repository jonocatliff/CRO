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
    category: "Watering",
    title: "High quality garden solution",
    excerpt:
      "Amet minim non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    image:
      "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=800&h=500&fit=crop&q=80",
    day: "12",
    month: "Feb",
  },
  {
    category: "Plant Care",
    title: "High quality garden solution",
    excerpt:
      "Amet minim non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=500&fit=crop&q=80",
    day: "24",
    month: "Mar",
  },
  {
    category: "Renovation",
    title: "High quality garden solution",
    excerpt:
      "Amet minim non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=500&fit=crop&q=80",
    day: "30",
    month: "Mar",
  },
];

export default function V1BlogSection() {
  return (
    <section id="blog" className="py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
          Our Blog
        </p>
        <h2 className="mt-3 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Our Latest Guides &amp; Tricks
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.map((p, i) => (
            <article key={`${p.category}-${i}`} className="overflow-hidden rounded-2xl bg-white">
              <div className="relative">
                <img src={p.image} alt={p.title} className="h-56 w-full object-cover" />
                <div className="absolute right-4 top-4 flex h-14 w-14 flex-col items-center justify-center rounded-md bg-[#1e8a3e] text-white shadow-md">
                  <span className="text-lg font-bold leading-none">{p.day}</span>
                  <span className="text-[10px] font-medium uppercase tracking-wide">{p.month}</span>
                </div>
              </div>
              <div className="border border-t-0 border-black/5 p-6">
                <p className="text-sm font-semibold text-[#1e8a3e]">{p.category}</p>
                <h3 className="mt-2 text-xl font-bold text-[#1a1a1a]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1a1a1a]/65">{p.excerpt}</p>
                <a className="mt-4 inline-block text-sm font-semibold text-[#1e8a3e]" href="#">
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="rounded-md bg-[#1e8a3e] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176d31]">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
