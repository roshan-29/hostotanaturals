# 8. SEO: how Google reads the site

## Why Next.js

A plain React app sends an empty page and builds it with JavaScript, which is
bad for search engines. Next.js **pre-renders** the page as HTML, so Google sees
all the text, headings and links immediately.

## What's in place

| Item | Where | Notes |
|------|-------|-------|
| Page title + description | `lib/site.ts` → `app/layout.tsx` | Shown in Google results |
| Keywords | `app/layout.tsx` | Minor signal |
| Canonical URL | `app/layout.tsx` (`alternates`) | Avoids duplicate pages |
| Open Graph / Twitter | `app/layout.tsx` | Preview when the link is shared on WhatsApp, Facebook, X |
| `robots.txt` | `app/robots.ts` | Allows all crawlers |
| `sitemap.xml` | `app/sitemap.ts` | Lists the page |
| Structured data (JSON-LD) | `app/page.tsx` | `Organization` (both addresses) + `Product` with INR prices per size |
| Language | `<html lang="en-IN">` | Indian English |
| One `<h1>` | Intro title "Mango Pickle" | Section titles are `<h2>` |

## To do before launch

- Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- Add a share image (`app/opengraph-image.png`, 1200×630) once real photos exist.
- Register the site in Google Search Console and submit `sitemap.xml`.
- Create or claim the Google Business Profile for both locations.
- Check the result with Google's Rich Results Test (for the product data).
