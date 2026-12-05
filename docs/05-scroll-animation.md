# 5. The animated illustrations

## Everything is SVG

All pictures are **inline SVG** drawn in React. No image or video files. Advantages:
sharp on every screen, tiny download, easy to recolour, and animatable from code.

## Realism toolkit (`components/art/Defs.tsx`)

Defined once and reused by id:

| Technique | Ids | Used for |
|---|---|---|
| Multi-stop radial/linear gradients | `g-mango`, `g-midi`, `g-chilli`, `g-masala`, `g-oil`, `g-glass`, `g-lid`, `g-kraft`, `g-wood`, `g-brass`, `g-ceramic` | Rounded, lit surfaces |
| Texture patterns | `p-speckle`, `p-grain`, `p-chunks`, `p-midichunks`, `p-fiber`, `p-woodgrain`, `p-weave`, `p-ridges` | Mango skin dots, spice grains, pickle pieces, kraft fibres, wood, bamboo weave, lid ridges |
| Filters | `soft-shadow` (feDropShadow), `inner-glow`, `ao` (blurred ground shadow), `small-shadow` | Depth, glass glow, objects sitting on the surface |
| Symbols | `s-mango`, `s-midi`, `s-chilli`, `s-cube`, `s-leaf`, `s-mustard`, `s-fenugreek` | Reused shapes via `<use>` |

Glass jars use translucent white→cream gradients (opacity ~0.06–0.6) with sharp vertical rim lights.

## Motion = a pure function of progress

Each scene in `scenes.tsx` is `Scene({ t })` where `t` is 0..1. Positions, rotations and opacities
are calculated from `t` only, so scrolling back plays the scene backwards exactly.

Helpers in `lib/anim.ts`:

- `seg(t, a, b)`: local progress of `t` between `a` and `b` (for staging actions)
- `easeOut`: the `cubic-bezier(0.22, 1, 0.36, 1)` curve
- `drop`: real gravity fall with one small bounce (mangoes landing)
- `lerp`, `clamp`, `easeInOut`

Example: a mango that starts falling at 20% of the step and lands by 55%:
```ts
const p = seg(t, 0.2, 0.55);
const y = lerp(-120, 350, drop(p));
```

## The process stage is now a photo (Dec 2026)
`components/PhotoStage.tsx` shows one photograph (`public/process/barni-table.webp`, original in
`work/reference/`). A virtual camera pans and zooms between details as you scroll: `KEYS` holds one
focus point (x, y as fractions of the photo) and zoom per step. On top, in photo coordinates so they move
with the picture: a breathing window glow, a light band that crosses the table with scroll, floating dust,
twinkling oil glints, a tiny handheld sway, then vignette + grain (`<Lens/>`).
To use a different photo: replace the file, update `PHOTO` (size) and move the `KEYS`, `GLINTS` and `MOTES`.
The older drawn scenes are kept in `work/archive-v2-svg-scenes/scenes.tsx`.

## Making the drawn art look real (hero, products)
- **Real textures, made in the browser.** `lib/textures.ts` paints mango skin, teak, kraft paper, lime plaster,
  tabletop planks, ground masala, clay speckle and film grain onto small canvases with seeded noise, then
  `Defs.tsx` uses them as SVG pattern images (`t-*`, and swaps into `p-speckle`, `p-fiber`, `p-woodgrain`, `p-grain`).
  Nothing is downloaded. Before the textures are ready the old flat patterns show.
- **A real setting.** `<Backdrop/>` (plaster wall, window light, soft light shafts, wooden table) is drawn first
  and `<Lens/>` (vignette + grain) last, so every step looks like one photo of a kitchen table.
- **Nothing is identical.** `hash(i)` gives each mango, cube, chilli and seed its own size, tilt, colour variant
  (`v`) and timing. There are 3 mango shapes and 3 cube shapes.
- **Physics, not slides.** Falls use gravity (`drop`), things squash slightly on landing (`sx`/`sy`), fast
  objects get motion blur (`blur` → filters `mb1..3`), sparks and grains follow arcs (`arc()` in scenes),
  the basket jolts on impact, the oil stream wobbles and splashes.
- **Hand-made edges.** The `rough` filter wobbles outlines of baskets, boards and clay pots.

## Ambient micro-animations (CSS)

Time-based loops that don't depend on scroll: `.wisp` (aroma rising), `.glint` (light sweeping over
glass), `.float` (spice particles drifting), `.shimmer` (oil stream). All switch off for reduced motion.

## Smooth scrolling

Lenis smooths wheel and trackpad and calls `emitScrollFrame()` each tick; scenes listen with `onScrollFrame()`.
