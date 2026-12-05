# 6. Illustrations: how to change or add art

## Change colours of a material
Edit the gradient stops in `components/art/Defs.tsx`. Example: riper mangoes → change `g-mango` stops.

## Add a new object
1. Draw it in `components/art/parts.tsx` as a small React component taking `x`, `y`, `s` (scale), `r` (rotation).
2. Reuse gradients/patterns from `Defs.tsx`; add a `<Shadow>` under it so it sits on the surface.

## Add a new product picture
`components/ProductArt.tsx`: add a branch for a new `art` value (for example a jar with a different label
title, or a `Pouch`). Add the product with that `art` value in `lib/products.ts`.

## Change a process step
`components/art/scenes.tsx`: each step is a function of `t`. Use `seg()` to time actions inside the step.
Captions and pill names are in `components/Process.tsx` (`STEPS`).

## Tips
- Keep shapes few and confident; texture comes from patterns.
- Every object needs a soft ground shadow (`<Shadow>`).
- Test with "reduce motion" switched on in your OS.

## Photos later?
If real photography is shot later, the old photo/video approach is archived in `work/archive-v1/`
(including generation prompts).
