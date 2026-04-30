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
            className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-[#0f4c25] shadow-2xl ring-1 ring-black/10 transition-transform hover:scale-[1.005]"
          >
            {/* Founder portrait */}
            <svg
              viewBox="0 0 360 200"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <radialGradient id="founder-bg" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stopColor="#dcfce7" />
                  <stop offset="55%" stopColor="#1e8a3e" />
                  <stop offset="100%" stopColor="#0f4c25" />
                </radialGradient>
              </defs>
              <rect width="360" height="200" fill="url(#founder-bg)" />
              {/* Body / shoulders */}
              <path d="M 90 200 Q 100 130 180 130 Q 260 130 270 200 Z" fill="#1a4d2e" />
              {/* Collar (light shirt over dark jacket) */}
              <path d="M 145 145 L 180 162 L 215 145 L 215 200 L 145 200 Z" fill="#fafdfb" opacity="0.96" />
              {/* Neck */}
              <rect x="167" y="100" width="26" height="40" rx="9" fill="#f7d7b3" />
              {/* Head */}
              <ellipse cx="180" cy="78" rx="42" ry="50" fill="#f7d7b3" />
              {/* Hair */}
              <path
                d="M 142 60 Q 150 22 180 22 Q 212 22 218 62 Q 218 44 200 36 Q 180 28 160 36 Q 142 44 142 60 Z"
                fill="#3b2415"
              />
              {/* Ears */}
              <ellipse cx="138" cy="80" rx="6" ry="10" fill="#f7d7b3" />
              <ellipse cx="222" cy="80" rx="6" ry="10" fill="#f7d7b3" />
              {/* Eyes */}
              <ellipse cx="162" cy="78" rx="3.5" ry="2.5" fill="#1f1108" />
              <ellipse cx="198" cy="78" rx="3.5" ry="2.5" fill="#1f1108" />
              {/* Eyebrows */}
              <path d="M 154 66 Q 162 63 170 66" stroke="#3b2415" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 190 66 Q 198 63 206 66" stroke="#3b2415" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {/* Cheeks */}
              <ellipse cx="148" cy="96" rx="7" ry="4" fill="#f4a079" opacity="0.5" />
              <ellipse cx="212" cy="96" rx="7" ry="4" fill="#f4a079" opacity="0.5" />
              {/* Nose */}
              <path d="M 180 80 Q 178 92 175 96 Q 178 100 184 98" stroke="#d8a079" strokeWidth="1.7" fill="none" strokeLinecap="round" />
              {/* Smile */}
              <path d="M 162 110 Q 180 122 198 110" stroke="#1f1108" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 167 112 Q 180 119 193 112 L 193 115 Q 180 121 167 115 Z" fill="#fff" />
            </svg>

            {/* Subtle gradient over the photo for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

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
