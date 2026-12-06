# 4. How it works

## Server vs browser

Next.js pre-renders the page as HTML (good for Google). React then "hydrates" it in
the browser and the interactive parts start (files marked `"use client"`).
The two Razorpay API routes run on the server.

## Nav (`Nav.tsx`)

Sticky cream bar: logo left, links centre, cart button (with item count) and red **Order now** right.
Order now scrolls to the shop. On phones the links move to a second row.

## Hero (`Hero.tsx`)

- Text column + illustration column (stacked on phones).
- Parallax: illustration layers have `data-depth`. Pointer movement (smoothed) and scroll
  shift deeper layers more. Turned off for reduced motion.

## Our process (`Process.tsx`)

- The section is 560% of the screen tall. Inside it, a sticky box stays on screen.
- Scroll progress `p` (0 → 1) becomes a position along 5 steps: `pos = p × 5`.
- Current step = `floor(pos)`; that step's local progress `t = pos − step` drives its scene.
- Neighbouring scenes cross-fade over a short window (`FADE`).
- **Step pills**: each shows a red fill bar for its progress; clicking scrolls (smoothly) to that step.
- Phones: pills in a row at the top, scene in the middle (zoomed in a little), caption below.
- Reduced motion: no pinning; clicking a pill shows that step's finished picture.

## Shop (`Shop.tsx`, `ProductArt.tsx`)

Card per product: illustration (zooms on hover), name, short line, description, spice level (1–5 chillies),
pack sizes, price, quantity stepper, Add to cart (opens the cart).

## Cart (`lib/cart.tsx`, `CartDrawer.tsx`)

- Cart lines = product + size + quantity, saved in the browser (localStorage).
- Drawer: change quantity, remove, subtotal, **Checkout** → Razorpay (see [13](13-payments-razorpay.md)).
- Escape or clicking outside closes it.

## Footer (`Footer.tsx`)

Forest green with trust points (100% natural, no artificial preservatives, small batches in Sirsi),
logo, contact, addresses and links. Its id is `contact`.
