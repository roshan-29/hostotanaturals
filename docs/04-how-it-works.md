# 4. How it works: the page from top to bottom

## Server vs browser

Next.js builds the page as **static HTML** at build time. Google and visitors
get readable HTML straight away (good for SEO). Then React "hydrates" it in the
browser and the interactive parts start (files marked `"use client"`).

## Load order (why the first screen is fast)

1. HTML, fonts and CSS load.
2. Only the **intro video** starts loading.
3. When the intro finishes, the page fires an event called `hostota:intro-done`
   (see `lib/scroll.ts`).
4. Only then do the later scenes start loading: the process frames, the jar
   frames and the hanging mango video.

## Navigation bar (`components/Nav.tsx`)

- Fixed at the top. Logo left, links centre, "Order now" pill right.
- **Colour flip:** every section has `data-theme="cream"` or `data-theme="red"`.
  On each scroll the nav checks which section is under it and switches:
  red text on cream, cream text on red.
- **Hide/show:** scrolling down by more than 4px hides it, and scrolling up
  shows it. Near the top it is always shown.
- Links scroll smoothly to `#process`, `#shop` and `#contact`.

## Section 1: Intro (`components/Intro.tsx`)

1. On load, the page jumps to the top and **scrolling is locked**: wheel, touch
   and arrow keys are blocked, and Lenis is stopped.
2. The intro video plays once. For its first 2.2 seconds the video is scaled up to
   fill the whole screen, then eases back as the camera pulls out. This is how
   the "extreme close-up, full screen" opening works on every screen shape.
3. When the video ends, the title "Mango *Pickle*" rises (CSS transition).
4. The title sits **between** two layers: the video (behind) and a cut-out
   picture of the crate and mangoes (in front). So the fruit hides the lower
   half of the title.
5. When the title finishes rising, scrolling unlocks and `intro-done` fires.

There are three cases:

- Video missing → shows a placeholder and simulates the timing.
- Autoplay blocked (some phones in low-power mode) → shows the final still with the title already up.
- Reduced motion → shows the final still, with no lock and no animation.

## Section 2: How it's made (`components/Process.tsx`)

- The section is 420% of the screen height. Inside it, a "sticky" box stays
  pinned to the screen while you scroll through that height.
- Scroll progress (0 → 1) picks which video frame to draw (see [05](05-scroll-animation.md)).
- Step indicator: mango → knife → chilli icons, joined by a turmeric line that
  fills with progress. The current step is highlighted:
  - 0–36% Picked green
  - 36–64% Cut fresh
  - 64–100% Spiced and oiled
- Desktop: captions on the left, video on the right. Phones: video on top (large),
  captions below.

## Section 3: Product and order (`components/Product.tsx`, `OrderBlock.tsx`)

- Pinned like section 2 (320% height).
- Left: the hanging mango, a looping video that touches the top edge of the screen.
- Centre: the jar frames (it fills, then the lid seals). This finishes at 85% of the scroll, then holds.
- Right: the order block, with a 2-line description, 100 g / 250 g / 500 g cards, the − 01 + stepper and Order now.
- On phones and portrait tablets, the order block moves **below** the pinned
  jar so text never overlaps the product.
- "Order now" opens Razorpay Checkout (see [13](13-payments-razorpay.md)). Without keys it shows a friendly "not switched on yet" note.

## Footer (`components/Footer.tsx`)

Cream background, logo, contact (placeholder email/phone in `lib/site.ts`) and both addresses. Its id is `contact`.
