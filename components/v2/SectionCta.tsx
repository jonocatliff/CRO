"use client";

import { capture } from "@/lib/posthog-client";

export default function SectionCta({
  label = "Get a Free Quote",
  href = "#quote",
}: {
  label?: string;
  href?: string;
}) {
  function handleClick() {
    capture("cta_clicked", {
      label,
      href,
      page: typeof window !== "undefined" ? window.location.pathname : undefined,
    });
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className="hidden md:inline-flex items-center gap-2 rounded-md bg-[#1e8a3e] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#176d31]"
    >
      {label}
      <span aria-hidden>→</span>
    </a>
  );
}
