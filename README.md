# Hostota Naturals: Pickles & Spice Powders

One-page shop for Hostota Naturals (Heggarni near Sirsi, and Pattanagere, Bengaluru, Karnataka):
an illustrated hero, a scroll-driven 5-step process story, product cards, a cart drawer and
Razorpay checkout. Built with Next.js (SEO-ready) and Lenis smooth scrolling. All artwork is
inline SVG, with no image or video files.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run preview    # static copy in preview-out/ (no payments)
```

Copy `.env.example` to `.env.local` and add Razorpay keys to switch on payments.
Set `NEXT_PUBLIC_SITE_URL` when deploying.

## Documentation

New to the project? Start with [`docs/README.md`](docs/README.md).

## Structure (short)

- `components/Hero.tsx`, `Process.tsx`, `Shop.tsx`, `CartDrawer.tsx`, `Footer.tsx`, `Nav.tsx`
- `components/art/`: SVG art kit (`Defs.tsx` gradients/textures/filters, `parts.tsx` objects, `scenes.tsx` process steps)
- `lib/products.ts`: products, sizes and placeholder prices (also used to price payments)
- `app/api/razorpay/`: payment order + verification (keys via env vars only)
