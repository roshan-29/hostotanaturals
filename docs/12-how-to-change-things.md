# 12. How to change things (recipes)

## Change a price or add a size
Edit `lib/products.ts`:
```ts
{ id: "1000", label: "1 kg", price: 999 },
```
The cards, Google product data and layout update automatically.
(With 4 sizes, change `.sizes { grid-template-columns: repeat(3, 1fr) }` to `repeat(4, 1fr)` in `globals.css`.)

## Change the intro text or location
`components/Intro.tsx`: search for "Hand-cut raw mangoes" or "Heggarni".

## Change the step captions
`components/Process.tsx` → the `STEPS` list. The thresholds (36% and 64%) are in the `active` line.

## Change the order description
`components/OrderBlock.tsx` → the `order__desc` paragraph.

## Add real contact details
`lib/site.ts` → `CONTACT` (currently placeholders hello@example.com / +91 00000 00000).
Use a public business number only, never personal data.

## Alternative: WhatsApp ordering instead of Razorpay (example)
In `OrderBlock.tsx`, inside `order()`:
```ts
const s = SIZES.find((x) => x.id === size)!;
const text = encodeURIComponent(`Hi, I'd like ${qty} × Mango Pickle ${s.label}`);
window.open(`https://wa.me/91XXXXXXXXXX?text=${text}`, "_blank");
```
Replace `91XXXXXXXXXX` with the business WhatsApp number.

## Change a colour
`app/globals.css` → `:root { --red: …; --cream: …; --turmeric: … }`.
Remember that the video backdrops must be re-graded to match.

## Make a scene longer or shorter to scroll through
`app/globals.css` → `.pin--process { height: 420vh }` and `.pin--product { height: 320vh }`.
Bigger = slower animation per scroll.

## Change the Google title/description
`lib/site.ts`.
