// Tiny client-side helper to capture PostHog events from forms / CTAs.
// Safe to call before posthog.init — events queue and replay once initialised.
import posthog from "posthog-js";

export function capture(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  try {
    posthog.capture(event, properties);
  } catch {
    // never block UX on analytics failures
  }
}
