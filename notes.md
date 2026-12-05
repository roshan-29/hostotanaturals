# Notes

## Decisions
- Next.js 16 (App Router, static export of one page) + Lenis for smooth scroll.
- Fonts: Fraunces (titles, prices), Manrope (body, labels). Colours: red #A8161A, cream #FFF3DF, turmeric #F2B53A (accents only).
- All footage is drawn with "contain" on a backdrop graded to the page colour, so text never overlaps or crops the product. On tall screens frame sequences zoom up to 1.7x (edges are invisible because the backdrop matches).
- Later scenes (frames, hanging mango) load only after the intro finishes.
- Nav mark is a symbol-only mango with stem and leaf (leaf echoes the Hostota logo), single colour so it flips red/cream.

- Intro location: "Heggarni, Sirsi, Karnataka." (Roshan confirmed Karnataka brand, not Guntur.)
- Heggarni address from public listing: 38/ Hostota, Siddhapura, Heggarni 581331, Karnataka.

- Order now uses Razorpay (Roshan, 5 Dec). Keys only via env vars; placeholders in .env.example.
- Nav and footer use the real Hostota logo (Roshan, 5 Dec), on a cream chip over red.
- Preview: static export published as a private claude.ai artifact (no payments).

## Open questions for Roshan
- Prices ₹149 / ₹299 / ₹549 are placeholders.
- Razorpay: add keys (test first); decide how to collect delivery address and where to save orders.
- Real contact email/phone (placeholders now: hello@example.com, +91 00000 00000).
- A high-resolution logo file would look sharper than the screenshot.
- Media generator: Higgsfield was not reachable from the build environment. Which tool to use, and OK to spend credits?
