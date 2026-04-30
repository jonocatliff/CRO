"use client";

import { useEffect } from "react";
import { capture } from "@/lib/posthog-client";

// Listens for clicks on any anchor with `data-cta="phone"` and fires a
// `phone_click` event in PostHog with the page + source. Lets you compute
// call-conversions per landing page even before a real call lands.
export default function PhoneClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const link = target.closest('a[data-cta="phone"]') as HTMLAnchorElement | null;
      if (!link) return;
      capture("phone_click", {
        page: window.location.pathname,
        source: link.dataset.source || "unknown",
        href: link.getAttribute("href") || undefined,
      });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
