# 7. Design system

## Colours (`app/globals.css`)

| Name | Hex | Use |
|---|---|---|
| `--green` forest green | `#234F32` | Headings, nav links, footer background, lids, labels |
| `--cream` warm cream | `#F6F3EB` | Page background, nav, text on green |
| `--red` spice red | `#C83E2B` | **Order now**, Add to cart, Checkout, hero title, heritage accents |
| `--cream-2` | `#EFE9DB` | Process background band |

Illustration colours: mango `#1B4D2B → #8DB600`, chilli masala `#8B1A10 → #D9381E`, oil `#F5A623` at 75%,
kraft `#C9A679 → #A67B5B`.

## Type
- **Fraunces** (soft, artisanal serif; heavy weights): hero, section titles, prices, product names.
- **Manrope**: body text; navigation and step labels in UPPERCASE with wide letter-spacing (0.14–0.24em).

## Layout rules
- Content max width 1400px; generous padding (`--pad`).
- Text never overlaps illustrations: they sit in separate grid areas.
- Breakpoints: 860px (nav compact, hero stacks), 900px / portrait tablet (process stacks),
  560px (nav links on second row), short landscape (process two compact columns).

## Logo
`public/brand/hostota-logo.png`: the real Hostota Naturals logo (background removed). In the green footer it
sits on a cream chip. A high-resolution original would look sharper.

## Accessibility
Visible focus ring, 44px touch targets, radio-group size buttons, `aria-label`s on illustrations,
cart drawer closes with Escape, reduced motion respected.
