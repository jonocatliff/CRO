type Logo = {
  name: string;
  style: "serif" | "allcaps" | "script" | "sans" | "mono";
  mark?: "dot" | "square" | "tri" | null;
};

const logos: Logo[] = [
  { name: "Maplewood", style: "serif" },
  { name: "URBAN GROVE", style: "allcaps" },
  { name: "northbridge", style: "script" },
  { name: "Pinnacle", style: "sans", mark: "tri" },
  { name: "RAVINE", style: "allcaps" },
  { name: "Greenline", style: "sans", mark: "dot" },
];

const Mark = ({ kind }: { kind: NonNullable<Logo["mark"]> }) => {
  if (kind === "dot") return <span className="mr-2 inline-block h-3.5 w-3.5 rounded-full bg-current" />;
  if (kind === "square") return <span className="mr-2 inline-block h-3.5 w-3.5 rotate-45 bg-current" />;
  return (
    <span
      className="mr-2 inline-block"
      style={{
        width: 0,
        height: 0,
        borderLeft: "8px solid transparent",
        borderRight: "8px solid transparent",
        borderBottom: "13px solid currentColor",
      }}
    />
  );
};

export default function BrandLogos() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.32em] text-[#1a1a1a]/50">
          ── Trusted by 200+ Toronto homeowners &amp; developers ──
        </p>

        <div className="mt-10 grid grid-cols-3 items-center gap-x-6 gap-y-8 md:grid-cols-6">
          {logos.map((l, i) => (
            <div
              key={`${l.name}-${i}`}
              className="flex h-14 items-center justify-center text-[#1a1a1a]/65 transition-colors hover:text-[#1e8a3e]"
            >
              {l.style === "serif" && (
                <span className="flex items-center" style={{ fontFamily: "Georgia, serif" }}>
                  {l.mark && <Mark kind={l.mark} />}
                  <span className="text-[18px] font-bold tracking-tight italic">{l.name}</span>
                </span>
              )}
              {l.style === "allcaps" && (
                <span className="text-[15px] font-extrabold tracking-[0.2em] uppercase">
                  {l.name}
                </span>
              )}
              {l.style === "script" && (
                <span
                  className="text-[24px]"
                  style={{ fontFamily: "'Brush Script MT', cursive", fontWeight: 400 }}
                >
                  {l.name}
                </span>
              )}
              {l.style === "sans" && (
                <span className="flex items-center text-[18px] font-extrabold tracking-tight">
                  {l.mark && <Mark kind={l.mark} />}
                  {l.name}
                </span>
              )}
              {l.style === "mono" && (
                <span className="font-mono text-[16px] font-bold">{l.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
