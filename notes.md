# Notes

## Decisions
- v2 design (Roshan, 5 Dec): green #234F32 + cream #F6F3EB, red #C83E2B for CTAs/heritage headings. Fraunces (display) + Manrope (wide-tracked uppercase labels).
- All visuals are rich inline SVG (gradients, textures, soft shadows), with no images/videos/placeholders. This replaces the v1 photo/video plan (archived in work/archive-v1/).
- Process: 5 steps (harvest, chop, roast & grind spices, oil & cure in barni, jar & box), scroll-scrubbed (pure function of scroll) + clickable step pills.
- Products: Midigayi Pickle (250 g/500 g/1 kg), Traditional Cut Mango Pickle (250 g/500 g/1 kg), Signature Pulav Powder (100 g/250 g). Prices are placeholders.
- Cart drawer (saved in browser) → Razorpay checkout. Server prices every line; signature verified. Keys only via env vars.
- Real Hostota logo in nav and footer (on a cream chip over green).
- Intro location: "Heggarni, Sirsi, Karnataka" (Karnataka brand, not Guntur).
- Contact placeholders: hello@example.com, +91 00000 00000.
- Preview: static export as a private claude.ai artifact (no payments).

- Process art is pure SVG + browser-made textures. It can look tactile but not photoreal; truly photoreal needs real photos/video of the process or paid AI video (needs Roshan's OK on credits).

- Process stage now uses Roshan's reference photo (barni on a table) with a scroll camera and light effects. Photo is only 736×986, so zoom is kept low.

## Open questions for Roshan
- Who owns the reference barni photo? It looks like a stock/Pinterest/AI image; confirm rights or replace with own photo before launch. A full-resolution original would be sharper.
- Real prices for all sizes.
- Razorpay keys (test first); how to collect delivery address; where to save paid orders.
- Real contact email/phone.
- High-resolution logo file.
- OK to delete work/archive-v1/ (old photo/video design)?
