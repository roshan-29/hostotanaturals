# 3. Folder structure

```
hostotanaturals/
├── app/
│   ├── layout.tsx          HTML shell, fonts, SEO metadata
│   ├── page.tsx            The page: puts the sections together + Google structured data
│   ├── globals.css         ALL styles (colours, layout, responsive rules, ambient animations)
│   ├── api/razorpay/       Server routes: create payment order, verify payment
│   ├── robots.ts           /robots.txt
│   └── sitemap.ts          /sitemap.xml
├── components/
│   ├── Nav.tsx             Sticky top bar: logo, links, cart button, Order now
│   ├── Hero.tsx            Hero text + illustrated crate scene with parallax
│   ├── Process.tsx         Pinned 5-step scroll story + step pills + captions
│   ├── Shop.tsx            Product cards (sizes, spice level, quantity, Add to cart)
│   ├── ProductArt.tsx      SVG illustration for each product
│   ├── CartDrawer.tsx      Slide-out cart and Razorpay checkout
│   ├── Footer.tsx          Green footer: trust points, contact, addresses
│   ├── SmoothScroll.tsx    Lenis smooth scrolling + scrollToId()
│   └── art/
│       ├── Defs.tsx        Shared SVG gradients, textures, shadows, filters, shapes
│       ├── parts.tsx       Reusable drawings: Mango, Chilli, Cube, Jar, Pouch, Crate, Basket, Gift box
│       └── scenes.tsx      The 5 process scenes, each a function of progress t
├── lib/
│   ├── products.ts         Products, sizes, prices (also used by the server for payments)
│   ├── cart.tsx            Cart state (React context, saved in the browser)
│   ├── anim.ts             Easing helpers (clamp, lerp, drop, easeOut…)
│   ├── scroll.ts           Scroll bus + section progress maths
│   ├── razorpay.ts         Reads Razorpay keys (server only)
│   └── site.ts             Site name, SEO text, URL, contact details
├── public/
│   ├── brand/hostota-logo.png   The logo (transparent PNG)
│   └── icon.svg            Browser tab icon
├── scripts/build-preview.mjs    `npm run preview`: static copy for the online preview
├── docs/                   This documentation
├── work/
│   ├── brand/              Original logo file
│   └── archive-v1/         The first (photo/video) design, kept for reference
├── .env.example            Names of the environment variables (no real values)
├── notes.md / log.md       Decisions + open questions / work log
└── package.json, tsconfig.json, next.config.ts
```

## Rule of thumb

| To change… | Edit |
|---|---|
| Look, colours, spacing | `app/globals.css` |
| Products, sizes, prices | `lib/products.ts` |
| A drawing | `components/art/parts.tsx` (objects) or `scenes.tsx` (process) |
| Gradients/textures | `components/art/Defs.tsx` |
| Step names and captions | `components/Process.tsx` → `STEPS` |
| Contact details, SEO title | `lib/site.ts` |
