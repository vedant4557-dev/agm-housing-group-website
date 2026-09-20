# AGM Housing Group — Website

A premium real-estate developer website for AGM Housing Group (Bhubaneswar,
Odisha), built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Verified build

`npx tsc --noEmit` and `npm run build` both pass cleanly (Google Fonts
require live network access, which is only unavailable in sandboxed/offline
environments — it will fetch normally on Vercel or any environment with
internet access).

## Project structure

```
app/                      Routes (App Router)
  page.tsx                 Homepage
  about/page.tsx            About AGM Housing
  contact/page.tsx          Contact + enquiry form
  gallery/page.tsx          Full gallery
  projects/[slug]/page.tsx  Reusable project landing page (Qala, Elegance, + future projects)
  api/lead/route.ts         Lead capture endpoint (Zoho CRM-ready)
  privacy-policy/, terms/   Legal placeholders — need legal review before launch
  sitemap.ts, robots.ts     SEO

components/                All UI components (Navbar, Hero, Founder, Gallery, ContactForm, etc.)
data/
  projects.ts               ⭐ Single source of truth for every project — add a project here,
                             no component/page code needs to change
  site.ts                    Nav links, founder bio, footer, brand-wide copy
lib/
  analytics.ts               Event tracking (page_view, lead_form_submit, whatsapp_click, etc.)
  validation.ts               Indian phone/email validation + Zoho lead payload shape

public/images/               Image folders + README on how to swap placeholders for real photography
```

## What's marked as a placeholder — and why

Per the brief's accuracy requirements, nothing on this site invents real
facts. Anywhere a project detail (RERA number, unit count, possession date,
amenities, trust statistics, founder biography details, social links, phone
number) hasn't been supplied, it renders as an explicit `[TO BE PROVIDED]`
rather than a plausible-looking fake value. Search the codebase for
`PLACEHOLDER_NOTE` and `[TO BE PROVIDED]` to find every one of these before
launch.

Photography is handled the same way: every image on the site is currently a
labeled placeholder frame (see `components/PlaceholderImage.tsx` and
`public/images/README.md`) rather than stock photography, so nothing reads
as a real AGM photo until you've supplied one.

## Before going live

1. **Content**: Replace every `[TO BE PROVIDED]` in `data/projects.ts` and
   `data/site.ts` with confirmed information.
2. **Photography**: Drop real images into `public/images/...` and swap each
   `<PlaceholderImage />` for `next/image` (see `public/images/README.md`).
3. **Founder quote**: `data/site.ts` → `founder.quoteAttributed` is `false`
   by default — only flip to `true` once CA Binod Kumar Agrawal has
   personally approved that attribution.
4. **Legal pages**: `/privacy-policy` and `/terms` are structural
   placeholders — have counsel finalize them, including RERA (Odisha)
   disclosures.
5. **CRM**: set `ZOHO_CRM_WEBHOOK_URL` and `ZOHO_CRM_API_TOKEN` as
   environment variables in Vercel to activate live lead forwarding
   (`app/api/lead/route.ts`). Until set, submissions are validated and
   logged only.
6. **Analytics**: wire GA4 / GTM / Meta Pixel / Google Ads by dropping their
   snippets into `app/layout.tsx`; `lib/analytics.ts` already pushes every
   event to `window.dataLayer`, `gtag`, and `fbq` if present.
7. **Domain**: update the hardcoded `https://www.agmhousing.com` references
   in `app/layout.tsx` and `app/sitemap.ts` / `app/robots.ts` to the real
   domain.

## Deploying

This deploys to Vercel the same way as your other projects — push to GitHub,
import into Vercel, and it will build with zero extra configuration.
