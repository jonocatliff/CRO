import SectionCta from "./SectionCta";

export default function FounderVideo() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-6 md:grid-cols-[1fr_1.4fr] md:px-10">
        {/* Left copy */}
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1e8a3e]">
            From the founder
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Meet <span className="text-[#1e8a3e]">Marco</span>.
            <br />
            45 seconds.
          </h2>
          <p className="text-[15px] leading-relaxed text-[#1a1a1a]/65">
            No corporate intro. No voice-over. Just the guy whose crew will be on your lawn — telling
            you what to expect.
          </p>
          <ul className="space-y-2 text-[15px] font-medium text-[#1a1a1a]/85">
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> 12 years on Toronto yards</li>
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Same crew on every job</li>
            <li className="flex gap-2"><span className="text-[#1e8a3e]">✓</span> Direct line, no call centre</li>
          </ul>
          <div className="pt-2">
            <SectionCta />
          </div>
        </div>

        {/* Video player */}
        <div className="relative">
          <button
            type="button"
            aria-label="Play 45-second founder intro"
            className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-[#e5e7eb] shadow-2xl ring-1 ring-black/10 transition-transform hover:scale-[1.005]"
          >

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-2xl transition-transform group-hover:scale-105">
                <span
                  className="ml-1.5"
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: "22px solid #1a1a1a",
                    borderTop: "14px solid transparent",
                    borderBottom: "14px solid transparent",
                  }}
                />
              </div>
            </div>

            {/* Top-left duration badge */}
            <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-sm">
              0:45
            </span>

            {/* Bottom caption */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-md bg-black/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              "Hey, I'm Marco — <span className="font-bold text-[#fde68a]">thanks for stopping by.</span>"
            </div>
          </button>

          {/* Real result chip */}
          <div className="absolute -bottom-5 left-6 hidden items-center gap-3 rounded-xl bg-white px-5 py-3 shadow-lg ring-1 ring-black/5 md:flex">
            <span className="text-2xl font-extrabold text-[#1e8a3e]">+33%</span>
            <span className="text-xs font-semibold leading-tight text-[#1a1a1a]/70">
              leads after adding
              <br />
              the founder video
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
