# 12. How to change things (recipes)

## Change a price, add a size, add a product
`lib/products.ts`. Each product has `variants` (`id`, `label`, `price`). The cards, cart, payment amount
and Google data all update automatically. New product: also give it an `art` and draw it in `ProductArt.tsx`.

## Change the spice level
`spice: 1–5` on the product.

## Change the hero text
`components/Hero.tsx`.

## Change process step names / captions
`components/Process.tsx` → `STEPS`.

## Real contact details
`lib/site.ts` → `CONTACT` (now placeholders hello@example.com / +91 00000 00000).

## Change a colour
`app/globals.css` → `:root`. Illustration colours: `components/art/Defs.tsx`.

## Make the process scroll longer/shorter
`app/globals.css` → `.pin--process { height: 560vh }`.

## Change the SEO title
`lib/site.ts`.
