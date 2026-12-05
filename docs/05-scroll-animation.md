# 5. Scroll-driven animation explained

## Why not just play a video?

A normal `<video>` cannot be scrubbed smoothly backwards and forwards by scroll
on every browser. So, like Apple does, we:

1. Turn each video clip into a numbered list of images (frames): `0001.webp`, `0002.webp` and so on.
2. Draw the right frame on a `<canvas>` based on how far you've scrolled.

## The golden rule: a pure function of scroll

```
frame = f(scroll position)
```

Nothing depends on time or on "what happened before". So scrolling back plays
everything in reverse perfectly, and jumping to any point shows the right frame.

## Progress maths (`lib/scroll.ts → sectionProgress`)

```
travel   = section height − screen height
progress = clamp( −sectionTop / travel , 0, 1 )
```

- progress 0 = the section top has just reached the top of the screen.
- progress 1 = the section bottom has reached the bottom of the screen.

## Joining clips with dissolves (`lib/frameSequence.ts`)

Several clips are placed on one timeline. Neighbouring clips **overlap by 10
frames** (`DISSOLVE_FRAMES` in `lib/media.ts`). In the overlap, the older clip is
drawn first and the newer one is drawn on top with growing transparency, which
gives a short cross-fade.

```
clip A: [==========]
clip B:          [==========]
                 ^^ dissolve (10 frames)
```

## Fitting the frame ("contain" + zoom)

- Frames are drawn with **contain**: the whole frame is always visible and never cropped.
- The video backdrop is graded to **exactly** the page colour, so the frame's
  edges are invisible.
- On tall screens (phones) it zooms up to 1.7× so the product stays large. The
  cropped edges are only backdrop, so nothing important is lost.

## Smart loading

- The first frame of each clip loads first. If it is missing, that clip shows a placeholder.
- The rest load in a "spread" order: the first, last and middle frames, then quarters, and so on.
  So a rough version is scrubbable early and fills in as more frames arrive.
- While a frame is still loading, the nearest loaded frame is shown.
- Canvas resolution follows the screen's pixel density (capped at 2× for speed).

## Smooth scrolling: Lenis (`components/SmoothScroll.tsx`)

Lenis smooths the wheel and trackpad. On every scroll tick it calls
`emitScrollFrame()`. Every scene listens with `onScrollFrame()` and redraws.
Lenis is turned off when the visitor prefers reduced motion.
