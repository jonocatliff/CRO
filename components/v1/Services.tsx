type Service = {
  title: string;
  description: string;
  icon: React.ReactNode;
  highlight?: boolean;
};

const PlantIcon = () => (
  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 48 V 30" />
    <path d="M32 30 C 22 28 16 18 18 8 C 28 10 34 20 32 30 Z" />
    <path d="M32 30 C 42 28 48 18 46 8 C 36 10 30 20 32 30 Z" />
    <path d="M22 48 H 42 L 40 56 H 24 Z" />
  </svg>
);

const SeedlingIcon = () => (
  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 50 V 30" />
    <path d="M32 30 C 28 22 18 22 14 30 C 22 34 30 32 32 30 Z" />
    <path d="M32 30 C 36 22 46 22 50 30 C 42 34 34 32 32 30 Z" />
    <path d="M16 56 H 48" />
  </svg>
);

const FountainIcon = () => (
  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 36 H 50 L 46 56 H 18 Z" />
    <path d="M28 36 V 26 C 28 22 36 22 36 26 V 36" />
    <path d="M32 22 V 12" />
    <path d="M28 14 L 32 10 L 36 14" />
    <path d="M22 36 C 22 30 28 28 32 30" />
    <path d="M42 36 C 42 30 36 28 32 30" />
  </svg>
);

const GardenCareIcon = () => (
  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 50 V 30" />
    <path d="M48 50 V 30" />
    <path d="M16 30 H 48" />
    <path d="M22 30 V 22" />
    <path d="M22 22 C 18 22 16 18 18 14 C 22 14 24 18 22 22 Z" />
    <path d="M22 22 C 26 22 28 18 26 14 C 22 14 20 18 22 22 Z" />
    <path d="M42 30 V 12" />
    <path d="M42 12 L 38 16" />
    <path d="M42 12 L 46 16" />
    <path d="M12 56 H 52" />
  </svg>
);

const services: Service[] = [
  {
    title: "Landscaping",
    description: "Landscaping takes on many forms, from installing trees.",
    icon: <PlantIcon />,
    highlight: true,
  },
  {
    title: "Plants Planting",
    description: "Landscaping takes on many forms, from installing trees.",
    icon: <SeedlingIcon />,
  },
  {
    title: "Water Fountain",
    description: "Landscaping takes on many forms, from installing trees.",
    icon: <FountainIcon />,
  },
  {
    title: "Garden Care",
    description: "Landscaping takes on many forms, from installing trees.",
    icon: <GardenCareIcon />,
  },
];

const ArrowRight = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 ${className}`}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default function V1Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <h2 className="text-center text-4xl font-bold tracking-tight md:text-5xl">
          <span className="text-[#1e8a3e]">Services</span> We Provide
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className={`rounded-lg border p-8 text-center transition-colors ${
                service.highlight
                  ? "border-[#1e8a3e] bg-[#1e8a3e] text-white"
                  : "border-black/10 bg-white text-[#1a1a1a] hover:border-[#1e8a3e]"
              }`}
            >
              <div className={service.highlight ? "text-white" : "text-[#1e8a3e]"}>
                <div className="mx-auto inline-flex">{service.icon}</div>
              </div>
              <h3 className={`mt-6 text-xl font-bold ${service.highlight ? "text-white" : "text-[#1a1a1a]"}`}>
                {service.title}
              </h3>
              <p className={`mt-3 text-sm leading-relaxed ${service.highlight ? "text-white/85" : "text-[#1a1a1a]/65"}`}>
                {service.description}
              </p>
              <div className={`mt-6 inline-flex ${service.highlight ? "text-white" : "text-[#1e8a3e]"}`}>
                <ArrowRight />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
