<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of your project. Three new client-side events were added to the v2 landing page components. `posthog-js` was already installed and `PostHogProvider` was already wired into the root layout — the missing piece was the `.env.local` file with the PostHog credentials, which has now been created. Three server components (`SectionCta`, `Faq`, `VideoTestimonials`) were converted to client components to enable event capture. The existing `phone_click` and `quote_submitted` events are preserved and unchanged.

| Event | Description | File |
|---|---|---|
| `cta_clicked` | User clicks a primary "Get a Free Quote" CTA button; captures `label`, `href`, and `page` | `components/v2/SectionCta.tsx` |
| `faq_expanded` | User opens an FAQ accordion item; captures `question` text and `page` | `components/v2/Faq.tsx` |
| `video_testimonial_play_clicked` | User clicks a video testimonial thumbnail; captures `reviewer_name`, `duration`, and `page` | `components/v2/VideoTestimonials.tsx` |

Pre-existing events (unchanged):

| Event | Description | File |
|---|---|---|
| `phone_click` | Clicks on any `<a data-cta="phone">` link; captures `page`, `source`, `href` | `components/posthog/PhoneClickTracker.tsx` |
| `quote_submitted` | Quote form submission; captures `page`, `has_phone` | `components/v2/QuoteForm.tsx` |
| `$pageview` | Fires on every client-side route change | `components/posthog/PostHogProvider.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard — Analytics basics:** https://us.posthog.com/project/404497/dashboard/1529952
- **Conversion funnel: Pageview → CTA → Quote submitted:** https://us.posthog.com/project/404497/insights/psinCxxW
- **Quote submissions over time:** https://us.posthog.com/project/404497/insights/p68uND9o
- **Phone clicks by source:** https://us.posthog.com/project/404497/insights/2Jx5xwIk
- **FAQ questions expanded (top questions):** https://us.posthog.com/project/404497/insights/3u4NOD9j
- **Phone clicks + Quote submissions combined:** https://us.posthog.com/project/404497/insights/ffUSUl3Z

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
