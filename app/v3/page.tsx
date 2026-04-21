import type { Metadata } from "next";
import BlogBody from "@/components/blog/BlogBody";
import SectionImage from "@/components/blog/SectionImage";
import VersionBanner from "@/components/blog/VersionBanner";
import { voicedPost } from "@/content/blog-voiced";
import pexels from "@/content/pexels.json";

export const metadata: Metadata = {
  title: voicedPost.title,
  description: voicedPost.description,
  alternates: { canonical: "/v3/" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function V3Page() {
  const p = voicedPost;
  const images = (pexels as Record<string, any>)["plumber-for-running-toilet"];
  const hero = images?.hero;

  return (
    <article className="container-x pt-10 pb-20 md:pt-14">
      <div className="mx-auto max-w-3xl">
        <VersionBanner
          version="v3 · Voice injected"
          title="Same prompt. Same Claude Code. Five reference files. Zero shame."
          body="Reads references/voice.md + humour.md + stats.md + stories.md + opinions.md before writing a word. Result: a blog post that's useful AND sounds like it was written by a 52-year-old Prahran plumber who refuses to stop making dad jokes. Scroll v2 and v3 back-to-back — you'll know which files Claude actually read."
          tone="good"
        />

        {hero && (
          <div className="mt-10">
            <SectionImage image={hero} priority />
          </div>
        )}

        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-5xl">
          {p.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink/60">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-brand text-xs font-bold text-white">
              MD
            </div>
            <div>
              <div className="font-medium text-ink">{p.author.name}</div>
              <div className="text-xs">{p.author.role}</div>
            </div>
          </div>
          <span>·</span>
          <span>{formatDate(p.publishedAt)}</span>
          <span>·</span>
          <span>{p.readingMinutes} min read</span>
        </div>

        <div className="mt-10 rounded-2xl border border-brand/20 bg-brand-soft/60 p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
            TL;DR
          </div>
          <p className="mt-2 text-[1.02rem] leading-relaxed text-ink/85">{p.tldr}</p>
        </div>

        <div className="mt-10">
          <BlogBody markdown={p.body} sectionImages={images} />
        </div>
      </div>
    </article>
  );
}
