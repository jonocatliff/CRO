import Link from "next/link";

const nav = [
  { label: "Home", href: "/v1/" },
  { label: "About", href: "#about" },
  { label: "Service", href: "#services" },
  { label: "Blog", href: "#blog" },
  { label: "Contact Us", href: "#contact" },
];

export default function V1Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between gap-6 px-6 md:px-10">
        <Link href="/v1/" className="text-2xl font-bold tracking-tight">
          <span className="text-[#1e8a3e]">M</span>
          <span className="text-[#1a1a1a]">Garden</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[15px] font-medium transition-colors ${
                item.label === "Home" ? "text-[#1e8a3e]" : "text-[#1a1a1a]/80 hover:text-[#1e8a3e]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="rounded-md border border-[#1e8a3e] px-5 py-2 text-sm font-semibold text-[#1e8a3e] transition-colors hover:bg-[#1e8a3e] hover:text-white">
            Log In
          </button>
          <button className="rounded-md bg-[#1e8a3e] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#176d31]">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
