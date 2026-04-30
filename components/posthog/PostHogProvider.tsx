"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import posthog from "posthog-js";
import { PostHogProvider as PHReactProvider } from "posthog-js/react";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let initialized = false;

function ensureInit() {
  if (initialized) return;
  if (typeof window === "undefined") return;
  if (!POSTHOG_KEY) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[posthog] NEXT_PUBLIC_POSTHOG_KEY not set — analytics disabled.");
    }
    return;
  }
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: "always",
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: true,
    session_recording: {
      maskAllInputs: false,
      maskInputOptions: { password: true, email: false },
    },
  });
  // Expose globally for console debugging.
  (window as unknown as { posthog: typeof posthog }).posthog = posthog;
  initialized = true;
}

// Init synchronously on client so flag hooks work on first render.
if (typeof window !== "undefined") ensureInit();

function PostHogPageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!initialized || typeof window === "undefined") return;
    const url = window.location.origin + pathname + (searchParams?.toString() ? `?${searchParams}` : "");
    posthog.capture("$pageview", { $current_url: url });
  }, [pathname, searchParams]);

  return null;
}

export default function PostHogProvider({ children }: { children?: React.ReactNode }) {
  return (
    <PHReactProvider client={posthog}>
      <Suspense fallback={null}>
        <PostHogPageviewTracker />
      </Suspense>
      {children}
    </PHReactProvider>
  );
}
