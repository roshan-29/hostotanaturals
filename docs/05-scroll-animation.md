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

## Ambient micro-animations (CSS)

Time-based loops that don't depend on scroll: `.wisp` (aroma rising), `.glint` (light sweeping over
glass), `.float` (spice particles drifting), `.shimmer` (oil stream). All switch off for reduced motion.

## Smooth scrolling

Lenis smooths wheel and trackpad and calls `emitScrollFrame()` each tick; scenes listen with `onScrollFrame()`.
