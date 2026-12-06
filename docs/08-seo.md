# 8. SEO

Next.js pre-renders the page so Google sees all text immediately.

| Item | Where |
|---|---|
| Title + description | `lib/site.ts` |
| Keywords, Open Graph, Twitter, canonical, robots | `app/layout.tsx` |
| `robots.txt`, `sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` |
| Structured data: Organization (both addresses) + one Product per item with INR offers per size | `app/page.tsx` |
| One `<h1>` ("Mango Pickle"), sections use `<h2>`/`<h3>` | components |

All illustrations are inline SVG with `aria-label`s, so there are no images to optimise.

## Before launch
- Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- Add a 1200×630 share image (`app/opengraph-image.png`).
- Google Search Console: verify and submit the sitemap.
- Google Business Profile for Heggarni (and Pattanagere).
- Check structured data with Google's Rich Results Test.
