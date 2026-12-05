# Hostota Naturals: Raw Mango Pickle

Single-page, scroll-driven product story for Hostota Naturals (Heggarni near
Sirsi, and Pattanagere, Bengaluru, Karnataka). Built with Next.js (static, SEO
ready) and Lenis smooth scrolling.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying (used for
canonical URL, sitemap and structured data).

## Media

Until real footage exists, every scene shows a clearly marked **PLACEHOLDER**.
Prompts for generating all stills and clips: [`work/media-prompts.md`](work/media-prompts.md).

- Intro: drop files into `public/media/intro/` (names in `lib/media.ts`).
- Scroll scenes: put clips in `media-src/process/` and `media-src/product/`,
  then run `npm run frames` (needs ffmpeg). It writes WebP frame sequences and
  `public/media/manifest.json`; the site picks them up automatically.
- Hanging mango loop: `public/media/product/mango-sway.mp4` and `mango-still.webp`.

## Documentation

New to the project? Start with [`docs/README.md`](docs/README.md).

## Structure

- `components/Intro.tsx`: reel hook, scroll locked until the title is up
- `components/Process.tsx`: pinned, scroll-scrubbed canvas + step indicator
- `components/Product.tsx`, `OrderBlock.tsx`: jar fill/seal, sizes, quantity, order
- `lib/frameSequence.ts`: canvas frame player with dissolves (pure function of scroll)
- `lib/products.ts`: sizes and placeholder prices
- `app/api/razorpay/`: payment order + verification (keys via `.env.local`, see `.env.example`)
