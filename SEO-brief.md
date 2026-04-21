# Build Brief: SEO Demo Site (Plumbing Company)
Date: 2026-04-15
Video: How I Hit 50,000 Clicks/Mo On Google With Claude Code ($500K+ earned With SEO)
Outline: files/briefs/filming-brief-2026-04-15-seo-website.md

## The Ask
Beautiful Next.js plumbing company website for the YouTube SEO video demo. Production-ready, deployed 1-2 weeks before filming so Google Search Console has real data.

## Pages Needed
- Homepage (hero + services overview + testimonials + CTA)
- About page (credentials, years in business, team)
- Contact page (real address, phone — needed for LocalBusiness schema)
- Services overview page
- Individual service page template (3-5 filled in with CTAs, trust signals, FAQ)
- Blog index page
- Individual blog post template (10-15 filled in)

## Stack
- Next.js 15 with `output: 'export'` (SSG — pre-rendered HTML)
- Tailwind CSS
- Deployed to Vercel
- Pexels API for images (build-time, converted to WebP)

## Design
- Clean, professional, "looks like someone paid $5K for it"
- One accent color, modern layout
- Reference a Dribbble screenshot for inspiration (grab during filming for the demo moment)

## Non-Obvious Requirements (DON'T FORGET)
1. **CLAUDE.md for the fictional plumbing BUSINESS voice** (NOT Jono's voice)
   - Business stories, tone, real numbers, local knowledge, opinions, pricing language
   - This is the template viewers will adapt for their own business
2. **Shared `on-page-seo.md` reference file** — both skills read this for title tags, meta, H1/H2, schema, alt text, internal linking, Open Graph, canonical URLs
3. **Blog creation skill** — does SERP analysis at write time (WebFetch top 3-5 ranking pages), writes to match format + exceed depth
4. **Service page creation skill** — same SERP pattern, conversion-focused output (hero + CTA, testimonials, FAQ, trust signals)
5. **Schema**: Article schema on blog posts. LocalBusiness + Service schema on service pages. Claude Code picks based on page type.
6. **Pexels API key** in `.env`, images auto-pulled by post keyword at build time, descriptive alt text added automatically
7. **Keyword handling**: same-intent variations go on ONE page (no cannibalization). One cluster = one page.

## Before Filming (checklist)
- [ ] Deploy to Vercel (2 weeks before filming)
- [ ] Submit sitemap to Search Console immediately after deploy
- [ ] Request indexing on key pages
- [ ] Generate 10-15 blog posts + 3-5 service pages
- [ ] Save "before" Lighthouse screenshot (before technical SEO pass in Ch 6)

## How to Use This Brief
1. Open a fresh Claude Code session in a new project folder
2. Paste: "Read files/build-briefs/build-brief-2026-04-15-seo-website.md and build a plumbing company website matching this spec. Start with site structure — homepage, blog index, blog template, service template. Make it look like someone paid $5K for it."
3. Iterate from there
