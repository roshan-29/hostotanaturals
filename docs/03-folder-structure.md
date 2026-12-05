# 3. Folder structure

```
hostotanaturals/
├── app/                    Next.js "App Router": the page itself
│   ├── layout.tsx          HTML shell, fonts, SEO metadata
│   ├── page.tsx            The single page: puts all sections together + structured data
│   ├── globals.css         ALL styles (colours, layout, responsive rules)
│   ├── api/razorpay/       Server routes: create payment order, verify payment
│   ├── robots.ts           Generates /robots.txt
│   └── sitemap.ts          Generates /sitemap.xml
├── components/             Pieces of the page (React components)
│   ├── Nav.tsx             Top bar: logo, links, Order now; flips colours, hides on scroll
│   ├── MangoMark.tsx       The mango symbol logo (SVG)
│   ├── SmoothScroll.tsx    Starts Lenis smooth scrolling
│   ├── Intro.tsx           Section 1: intro video, scroll lock, title rise
│   ├── Process.tsx         Section 2: pinned scroll video + step indicator
│   ├── Product.tsx         Section 3: hanging mango, jar video, order block placement
│   ├── OrderBlock.tsx      Size cards, quantity stepper, Order now button
│   ├── Footer.tsx          Contact and addresses
│   └── useFrameSequence.ts Connects a canvas to scroll position
├── lib/                    Logic and settings (no visuals)
│   ├── scroll.ts           Scroll "bus", progress maths, intro-done event
│   ├── frameSequence.ts    Draws image frames on a canvas with dissolves
│   ├── media.ts            Where every media file lives, placeholder settings
│   ├── products.ts         Sizes and prices
│   ├── razorpay.ts         Reads Razorpay keys (server only)
│   └── site.ts             Site name, title, description, URL, contact
├── public/                 Files served as-is
│   ├── icon.svg            Browser tab icon
│   ├── brand/              Hostota logo (transparent PNG)
│   └── media/              Real photos, videos, frame sequences (when generated)
├── media-src/              Source video clips before converting to frames (not served)
├── scripts/
│   ├── extract-frames.mjs  The `npm run frames` script
│   └── build-preview.mjs   The `npm run preview` script (static preview copy)
├── work/
│   └── media-prompts.md    Prompts for generating all media
├── docs/                   This documentation
├── .env.example            Names of the environment variables (no real values)
├── notes.md                Decisions + open questions
├── log.md                  Work log
├── package.json            Project name, scripts, dependencies
├── tsconfig.json           TypeScript settings
└── next.config.ts          Next.js settings
```

## Rule of thumb

- Want to change **how it looks**? → `app/globals.css`
- Want to change **text**? → the component in `components/`
- Want to change **prices/sizes**? → `lib/products.ts`
- Want to change **media file names**? → `lib/media.ts`
- Want to change **Google title/description**? → `lib/site.ts`
