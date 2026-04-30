import Link from "next/link";
import Logo from "./Logo";
import { business } from "@/lib/business";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-paper/80 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href="/" aria-label={`${business.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${business.phoneE164}`}
            className="hidden text-sm font-semibold text-ink/80 hover:text-ink lg:inline"
          >
            {business.phone}
          </a>
          <a href={`tel:${business.phoneE164}`} className="btn-brand">
            Call now
          </a>
        </div>
      </div>
    </header>
  );
}
