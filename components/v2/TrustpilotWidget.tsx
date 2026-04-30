export default function TrustpilotWidget() {
  return (
    <section className="border-y border-black/5 bg-[#fafdfb] py-8">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-4 px-6 sm:flex-row sm:justify-center sm:gap-8 md:px-10">
        {/* Logo + verified */}
        <div className="flex items-center gap-2">
          <span className="text-xl text-[#00b67a]">★</span>
          <span className="text-lg font-extrabold text-[#1a1a1a]">Trustpilot</span>
        </div>

        {/* Stars */}
        <div className="flex gap-0.5">
          {[1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="flex h-7 w-7 items-center justify-center bg-[#00b67a] text-base text-white"
            >
              ★
            </span>
          ))}
          <span className="relative flex h-7 w-7 items-center justify-center bg-[#d6dadd] text-base text-white">
            ★
            <span className="absolute inset-y-0 left-0 flex w-[70%] items-center justify-start overflow-hidden bg-[#00b67a] pl-1">
              ★
            </span>
          </span>
        </div>

        {/* Score */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-extrabold text-[#00b67a]">4.7</span>
          <span className="text-sm font-semibold text-[#1a1a1a]/60">/ 5</span>
        </div>

        {/* Count */}
        <div className="text-sm text-[#1a1a1a]/75">
          based on <span className="font-bold text-[#1a1a1a]">67 reviews</span>
        </div>
      </div>
    </section>
  );
}
