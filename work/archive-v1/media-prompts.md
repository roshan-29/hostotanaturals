# Media generation prompts: Hostota raw mango pickle site

These prompts work with any image + video generator that supports
image editing (edit a still from the previous still) and start/end-frame video
(e.g. Higgsfield, Kling, Veo, Runway). **Confirm with Roshan before spending
paid credits.**

## Rules for every asset

- Photoreal studio product footage. Never cartoon, 3D-render look or illustration.
- Flat seamless backdrop, graded to **exactly** the page colour:
  - Scene 1 (intro): warm cream `#FFF3DF` (RGB 255, 243, 223)
  - Scenes 2 and 3: chilli red `#A8161A` (RGB 168, 22, 26)
  - After generation, colour-correct the backdrop to that exact value and check
    with an eyedropper at all four corners. Any visible frame edge = reject.
- Keep the product inside the centre 60% of the frame (safe area for phones;
  the site zooms in on tall screens).
- No hands, no people, no text, no logos, no watermarks.
- Camera locked off unless the shot is meant to move. Real gravity, real-time speed.
- Each keyframe still is an **edit of the previous still** (same camera, lens,
  light, set). Never regenerate a scene from scratch between keyframes.
- Video = generate between a start frame and an end frame from the stills.
- Landscape: 1920×1080 (16:9). Intro also needs a portrait cut: 1080×1350 (4:5).

Shared style line (append to every prompt):

> photoreal commercial product photography, studio softbox key light from upper
> left, soft fill, gentle natural shadow on the floor, 50mm lens, f/8, sharp
> focus, rich appetising colour, seamless flat backdrop, no text, no people, no hands

---

## Scene 1: Intro reel (cream, plays once, ~5 s)

Files: `public/media/intro/intro.mp4`, `intro-portrait.mp4`,
`end.webp`, `end-portrait.webp`, `foreground.webp`, `foreground-portrait.webp`

**Still 1A: empty crate, wide (the resting framing)**
> An empty bright red ventilated plastic produce crate with slotted sides,
> standing centred on a seamless warm cream backdrop (#FFF3DF), seen from the
> front at a slightly high angle. The crate fills about 60% of the frame width
> and sits in the lower half of the frame. Empty space above it. [style line]

**Still 1B: extreme close-up (edit of 1A)**
> Same crate, same light. Camera pushed in to an extreme close-up of the crate's
> slotted side so the red plastic and slots fill the entire frame. [style line]

**Still 1C: crate full of mangoes (edit of 1A)**
> Same crate, same camera and light as 1A. The crate is now heaped with whole
> raw green mangoes (firm, unripe, matte green skin, a few with short stems),
> the pile rising slightly above the rim. Nothing else changes. [style line]

**Video 1-i: pull-back** (start 1B → end 1A, ~2.2 s)
> One smooth continuous dolly pull-back from the extreme close-up of the slotted
> crate side to the wide shot of the empty crate on cream. Constant speed easing
> out at the end. No other motion.

**Video 1-ii: mangoes drop** (start 1A → end 1C, ~2.5 s, camera locked)
> Locked-off camera. Raw green mangoes fall from above frame into the empty
> crate with real weight: they hit, bounce slightly, roll and settle into a pile.
> Real-time speed, real gravity. Ends perfectly still on the settled pile.

Join 1-i and 1-ii into `intro.mp4` (H.264, no audio, ~5 s). Repeat for portrait.

**Cut-outs:** export the last frame as `end.webp`. Then cut the crate + mangoes
out of that last frame on a transparent background (`foreground.webp`). The site
puts the "Mango *Pickle*" title between the video and this cut-out, so the title
rises from behind the crate with its lower half hidden by the fruit. After
adding the files, tune `--title-top`, `--title-size`, `--title-drop` and
`--clip-bottom` in `app/globals.css` (`.intro__stage`) so the title's middle
sits on the top of the fruit.

---

## Scene 2: How it's made (red, scroll-scrubbed)

Source clips go in `media-src/process/`; run `npm run frames`.

**Still 2A** (edit of 1C, backdrop changed)
> Same crate of raw green mangoes, same camera and light, but the seamless
> backdrop and floor are now deep chilli red (#A8161A). [style line]

**Still 2B: cubes in the air** (edit of 2A)
> Three raw green mangoes suspended in mid-air above the crate, each split into
> clean skin-on cubes (green skin, pale yellow-white flesh) flying apart, a few
> droplets of juice. Frozen motion. [style line]

**Still 2C: pile of cubes** (edit of 2A, crate removed)
> Crate gone. A neat heap of skin-on raw mango cubes sits centred on the red
> floor, lower half of frame. [style line]

**Still 2D: spiced** (edit of 2C)
> Same heap of mango cubes, now coated in bright red chilli powder, coarse salt
> crystals and black mustard seeds, glistening with a thin film of oil. [style line]

**Video 2a `leap-slice.mp4`** (2A → 2B, ~4 s, locked)
> A few mangoes leap up out of the crate and are cleanly sliced in mid-air into
> skin-on cubes, as if by an invisible blade. No knife, no hands visible.
> Real-time speed with a short slow-motion moment at the slice.

**Video 2b `cubes-land.mp4`** (2B → 2C, ~3 s, locked)
> The flying cubes fall with real gravity and land in a heap on the red floor,
> small bounces, then settle.

**Video 2c `spice-pour.mp4`** (2C → 2D, ~4 s, locked)
> From above frame, red chilli powder, salt crystals and black mustard seeds
> pour onto the heap of mango cubes, then a thin stream of oil drizzles over
> them. Powder settles, no dust clouds covering the frame.

---

## Scene 3: Product and order (red)

**Still 3A: empty jar** (new set, same red backdrop and light)
> A premium clear glass jar with a wide mouth, empty and open, standing centred
> on the seamless chilli red backdrop (#A8161A). Gold metal lid resting nowhere
> in frame. [style line]

**Still 3B: full jar** (edit of 3A)
> The same jar now filled to the shoulder with thick, oily, deep red South
> Indian raw mango pickle: chunky skin-on mango pieces, visible mustard seeds,
> a glossy layer of red oil on top. Still open. [style line]

**Still 3C: sealed** (edit of 3B)
> Same filled jar, now sealed with a polished gold screw-top lid. [style line]

**Video 3a `jar-fill.mp4`** (3A → 3B, ~4 s, locked)
> Thick oily mango pickle pours into the glass jar from above frame and fills it
> up to the shoulder. Real viscosity, oil coating the glass.

**Video 3b `lid-seal.mp4`** (3B → 3C, ~2 s, locked)
> A gold lid descends from above frame onto the jar and twists shut. No hands.

Source clips go in `media-src/product/`; run `npm run frames`.

**Hanging mango loop** `public/media/product/mango-sway.mp4` (+ `mango-still.webp`)
> Tall portrait frame (2:3). A single raw green mango hangs by its stem from
> the very top edge of the frame, with one leaf, against the seamless chilli red
> backdrop (#A8161A). It sways very gently, like a breeze. Locked camera.
> Seamless loop, ~6 s. [style line]

---

## Quality check before using any clip

- [ ] No morphing objects (mango count, shape and cubes stay consistent)
- [ ] Framing does not drift (locked shots stay locked)
- [ ] No stray props, hands, text or watermarks
- [ ] Backdrop matches the page colour exactly in every frame (check corners)
- [ ] Real gravity and real-time speed
- [ ] Last frame of each clip matches the first frame of the next (dissolves are short)
