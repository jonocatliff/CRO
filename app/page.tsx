import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SEO Demo — Plumbing Co · 6 versions, one project",
  description:
    "Six iterative versions of the same site, showing every chapter of the SEO workflow: scaffold, AI-slop blog, voice injection, landing page, on-page SEO, technical SEO.",
  alternates: { canonical: "/" },
};

const versions = [
  {
    id: "v1",
    href: "/v1/",
    chapter: "Ch 2",
    title: "Scaffolded site",
    body: "Claude Code builds the site from a one-line prompt. Homepage, design, feature grid, testimonials. No content yet.",
    tone: "bg-white",
    tag: "Start",
  },
  {
    id: "v2",
    href: "/v2/",
    chapter: "Ch 3a",
    title: "AI blog slop",
    body: "Same Claude Code, no voice files. Writes the blog post. Reads like every other AI post on the internet.",
    tone: "bg-amber-50 border-amber-200",
    tag: "Before",
  },
  {
    id: "v3",
    href: "/v3/",
    chapter: "Ch 3b",
    title: "Voice injected",
    body: "Add references/ folder (voice, humour, stats, stories, opinions). Same prompt. Post reads like a real plumber wrote it.",
    tone: "bg-emerald-50 border-emerald-200",
    tag: "After",
  },
  {
    id: "v4",
    href: "/v4/",
    chapter: "Ch 5",
    title: "Landing page",
    body: "Different page type, same voice. Toilet repair service page built in one shot — conversion copy, trust signals, FAQ, pricing table.",
    tone: "bg-white",
    tag: "Service",
  },
  {
    id: "v5",
    href: "/v5/",
    chapter: "Ch 6a",
    title: "On-page SEO",
    body: "Same post. Now with FAQPage + Article + BreadcrumbList + Person schema, TOC, author card, internal links, OG meta.",
    tone: "bg-emerald-50 border-emerald-200",
    tag: "SEO pass",
  },
  {
    id: "v6",
    href: "/v6/",
    chapter: "Ch 6b",
    title: "Technical SEO",
    body: "v5 + site-wide: sitemap.xml, robots.txt, canonical URLs, OG images, Core Web Vitals, semantic HTML5. Lighthouse-ready.",
    tone: "bg-ink text-paper border-ink",
    tag: "Shipped",
  },
];

export default function Home() {
  return (
    <div className="container-x pt-12 pb-24 md:pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="eyebrow">The SEO workflow — live demo</div>
        <h1 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tightest md:text-6xl">
          Six versions. <span className="squiggle">One Next.js project.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-ink/70">
          Each version is the same site, one chapter further along. Scaffold → AI slop → voice
          injection → landing page → on-page SEO → technical SEO. Click any card to see that
          version.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {versions.map((v) => {
          const isDark = v.tone.includes("bg-ink");
          return (
            <Link
              key={v.id}
              href={v.href}
              className={`group relative overflow-hidden rounded-3xl border p-7 shadow-card transition-shadow hover:shadow-xl ${v.tone}`}
            >
              <div className={`flex items-center justify-between ${isDark ? "text-paper/70" : "text-ink/60"}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                  {v.chapter} · {v.id}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    isDark ? "bg-paper/10 text-paper" : "bg-ink/5 text-ink/60"
                  }`}
                >
                  {v.tag}
                </span>
              </div>
              <div className={`mt-4 font-display text-2xl font-bold leading-tight tracking-tight ${isDark ? "text-paper" : "text-ink"}`}>
                {v.title}
              </div>
              <p className={`mt-3 text-sm leading-relaxed ${isDark ? "text-paper/70" : "text-ink/65"}`}>
                {v.body}
              </p>
              <div className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${isDark ? "text-paper" : "text-brand"}`}>
                Open {v.id}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M3 7h8m-3-4 4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-ink/10 bg-white p-6 text-sm text-ink/70 shadow-card">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/60">
          How to watch the demo
        </div>
        <ol className="mt-3 space-y-2 pl-5 marker:text-ink/40 list-decimal">
          <li>
            Open <Link href="/v2/" className="font-semibold text-brand hover:underline">v2</Link> and{" "}
            <Link href="/v3/" className="font-semibold text-brand hover:underline">v3</Link> side by side. Same URL pattern, unrecognisably different content.
          </li>
          <li>
            View-source on <Link href="/v6/" className="font-semibold text-brand hover:underline">v6</Link> to see the schema markup Google eats.
          </li>
          <li>
            Open <a href="/sitemap.xml" target="_blank" rel="noopener" className="font-semibold text-brand hover:underline">/sitemap.xml</a> and <a href="/robots.txt" target="_blank" rel="noopener" className="font-semibold text-brand hover:underline">/robots.txt</a> — these are the technical SEO artifacts from v6.
          </li>
        </ol>
      </div>
    </div>
  );
}
