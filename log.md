# Log

## 2026-12-05
- Built the Next.js single-page site: fixed nav (flips colours, hides on scroll down), intro reel with scroll lock and title rise, pinned process scene with step indicator, pinned product scene with jar sequence and order block, footer/contact.
- SEO: metadata, Open Graph, canonical, robots.txt, sitemap.xml, JSON-LD (Organization + Product with INR offers).
- Reduced motion: finished states, no pinning, no smooth scroll.
- All media are marked placeholders. Wrote generation prompts in work/media-prompts.md and a frame extraction script (npm run frames).
- Checked layouts on desktop 1440×900, tablet landscape 1180×820, phone 390×844 and phone landscape 844×390.
- Changed intro location from Guntur to "Heggarni, Sirsi, Karnataka"; added full Heggarni address to footer and structured data.
- Added docs/ onboarding folder (overview, setup, structure, how it works, animation, media, design, SEO, deploy, skills A-Z, troubleshooting, recipes).
- Razorpay checkout (server-side order + signature verify), placeholder contact details, real Hostota logo in nav/footer, static preview build (npm run preview) published on claude.ai, docs 13 + run steps.
- v2 redesign: green/cream/red palette, SVG art kit, illustrated hero with parallax, 5-step scroll process with step pills, 3 product cards, cart drawer + Razorpay cart checkout, green trust footer. v1 moved to work/archive-v1/. Docs updated.
- Realism pass on process animation: procedural textures (lib/textures.ts), kitchen-table backdrop + lens grain, varied mangoes/cubes, gravity/squash/motion blur, rough edges, wobbling oil, arcs for seeds and powder. Docs 05 and 10 updated.
- Process stage switched to Roshan's reference photo with a scroll-driven camera, window light, light sweep, dust, oil glints, handheld sway and grain. SVG scenes archived in work/archive-v2-svg-scenes/.
