"use client";

import SectionCta from "./SectionCta";
import { capture } from "@/lib/posthog-client";

// Site-themed green/cream gradients only — no random colors.
const placeholders = [
  { name: "Sarah · Etobicoke", duration: "0:32", gradient: "from-[#e8f5ec] to-[#1e8a3e]" },
  { name: "Mike · Scarborough", duration: "0:28", gradient: "from-[#f5faf6] to-[#2d6a3e]" },
  { name: "Aisha · Mississauga", duration: "0:45", gradient: "from-[#dcfce7] to-[#176d31]" },
  { name: "Jordan · North York", duration: "0:40", gradient: "from-[#e8f5ec] to-[#0f4c25]" },
  { name: "Priya · Liberty Village", duration: "0:33", gradient: "from-[#f5faf6] to-[#1e8a3e]" },
  { name: "Tom · Leslieville", duration: "0:36", gradient: "from-[#dcfce7] to-[#1a4d2e]" },
  { name: "Maria · The Junction", duration: "0:29", gradient: "from-[#e8f5ec] to-[#176d31]" },
  { name: "Dee · Riverdale", duration: "0:38", gradient: "from-[#f5faf6] to-[#0f4c25]" },
  { name: "Nico · Beaches", duration: "0:34", gradient: "from-[#dcfce7] to-[#1e8a3e]" },
];

export default function VideoTestimonials() {
  function handlePlayClick(name: string, duration: string) {
    capture("video_testimonial_play_clicked", {
      reviewer_name: name,
      duration,
      page: typeof window !== "undefined" ? window.location.pathname : undefined,
    });
  }

  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
              Video Testimonials
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
              From real <span className="text-[#1e8a3e]">Toronto</span> clients
            </h2>
          </div>
          <SectionCta />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {placeholders.map((v, i) => (
            <div
              key={i}
              role="button"
              tabIndex={0}
              aria-label={`Play video testimonial from ${v.name}`}
              onClick={() => handlePlayClick(v.name, v.duration)}
              onKeyDown={(e) => e.key === "Enter" && handlePlayClick(v.name, v.duration)}
              className={`relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br ${v.gradient} cursor-pointer`}
            >
              {/* Head + shoulders silhouette */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMax meet"
                className="absolute inset-0 h-full w-full"
                aria-hidden
              >
                <circle cx="50" cy="40" r="14" fill="rgba(255,255,255,0.18)" />
                <path
                  d="M 22 100 Q 28 64 50 64 Q 72 64 78 100 Z"
                  fill="rgba(255,255,255,0.18)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-white/95 shadow-md" />
                <div
                  className="absolute"
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: "12px solid #1a1a1a",
                    borderTop: "8px solid transparent",
                    borderBottom: "8px solid transparent",
                    marginLeft: 4,
                  }}
                />
              </div>
              <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white">
                {v.name}
              </span>
              <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                {v.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
