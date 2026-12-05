# 7. Design system

## Colours (CSS variables in `app/globals.css`)

| Name | Hex | Use |
|------|-----|-----|
| `--red` chilli red | `#A8161A` | Main scenes (process, product), text on cream |
| `--cream` warm cream | `#FFF3DF` | Intro, footer, text on red |
| `--turmeric` turmeric yellow | `#F2B53A` | **Small accents only**: labels on red, the step line, focus outline |

## Fonts (loaded by `next/font/google` in `app/layout.tsx`)

| Font | Use |
|------|-----|
| **Fraunces** (soft, chunky serif) | Titles and prices. Uses the "SOFT" and "opsz" variable settings. |
| **Manrope** | Body text, and small UPPERCASE labels with wide letter-spacing (0.14–0.22em) |

## Mood

Bold, appetising and minimal, with lots of empty space and very little text.

## Hard rules

- Text is **never cropped** and **never overlaps the product**, at any screen size.
  This is done with grid layouts: text and media sit in separate cells, never on top of each other.
- All media is photoreal. Placeholders are clearly marked and temporary.

## Responsive breakpoints

| Condition | What changes |
|-----------|--------------|
| `max-width: 680px` | Nav gets smaller links and a smaller pill |
| `max-width: 420px` | Nav even tighter. Intro description and location stack. |
| `max-width: 340px` | "Our process" link hides (very small phones only) |
| `max-width: 760px` or portrait tablet | Process: video on top, steps below. Product: order block below the jar. |
| `orientation: portrait` | Intro uses the 4:5 media and portrait title settings |
| short landscape (`max-height: 460px`) | Intro footer text gets smaller |
| `prefers-reduced-motion: reduce` | No pinning, no smooth scroll, finished states only |

## Logo

- Nav and footer use the real Hostota Naturals logo: `public/brand/hostota-logo.png`
  (background removed from the supplied image; original kept in `work/brand/`).
  Over red sections the nav puts it on a small cream chip so the green stays readable.
- A higher-resolution logo (SVG or large PNG) would look sharper; replace the file with the same name.
- `components/MangoMark.tsx` (a symbol-only mango) is kept as a spare icon.
- Browser icon: `public/icon.svg` (a cream mango on a red rounded square).

## Accessibility

- Keyboard focus shows a turmeric outline.
- Size cards are real radio buttons (hidden visually, still keyboard-usable).
- Canvases have `aria-label` descriptions.
- Reduced motion is respected.
