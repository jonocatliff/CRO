# CRO

Conversion-rate optimization demo for the YouTube masterclass.
Next.js + Tailwind, PostHog wired for A/B + heatmaps + replay, Vercel-deployable.

## Routes
- `/v1` — first-prompt landscaping site (control)
- `/v1/landscaping-toronto` — first-prompt landing page
- `/v2` — optimized landing page (test variant via PostHog `ab-testing` flag)
- `/thank-you` — conversion page with embedded booking calendar

## Setup
```bash
npm install
cp .env.example .env.local   # paste NEXT_PUBLIC_POSTHOG_KEY
npm run dev
```
