# 10. Skills and tools used, A to Z

Every skill a new person needs to understand and work on this site, with what
it is, where it's used here, and where to learn it. ★ = learn this first.

| Skill / tool | What it is | Where used here | Learn |
|---|---|---|---|
| **Accessibility (a11y)** | Making sites usable for everyone (keyboard, screen readers, reduced motion) | Radio size cards, aria labels, focus outline, reduced motion | web.dev/learn/accessibility |
| **Aspect ratio** | Width:height of a frame (16:9, 4:5, 2:3) | Stages and media sizes | MDN `aspect-ratio` |
| **Cart state (React Context + localStorage)** | Sharing data between components and remembering it | `lib/cart.tsx` | react.dev "Passing data deeply with context" |
| **CSS keyframe animations** | Looping motion defined in CSS | Aroma wisps, glints, floating spice | MDN "Using CSS animations" |
| **CSS** ★ | Styling language for the web | `app/globals.css` | web.dev/learn/css |
| **CSS custom properties (variables)** | `--red`, `--title-top` etc. | Colours, intro tuning | MDN "Using CSS custom properties" |
| **CSS Grid & Flexbox** ★ | Layout systems | Nav, process, product, order layouts | cssgridgarden.com, flexboxfroggy.com |
| **CSS transitions** | Smooth change between two states | Title rise, nav hide/flip | MDN "CSS transitions" |
| **Easing & motion physics** | Speed curves (`cubic-bezier(0.22,1,0.36,1)`), gravity, bounce | `lib/anim.ts`, all scenes | easings.net |
| **Events (DOM)** | Listening for scroll, wheel, touch, keys, media events | Scroll lock, video end, intro-done | MDN "Events" |
| **HMAC signatures** | Proving a message came from someone who knows a secret | Razorpay payment verification | Razorpay docs "Verify payment signature" |
| **Git & GitHub** ★ | Version control, branches, pull requests | Whole project | learngitbranching.js.org, GitHub Skills |
| **Google Fonts / `next/font`** | Self-hosted, fast web fonts | Fraunces + Manrope in `layout.tsx` | nextjs.org/docs (Fonts) |
| **Hydration** | React taking over server-rendered HTML in the browser | Why media mounts after load in `Intro.tsx` | react.dev |
| **IntersectionObserver / getBoundingClientRect** | Knowing where elements are on screen | Nav colour flip, section progress | MDN |
| **JavaScript (ES2020+)** ★ | The programming language of the web | Everything interactive | javascript.info |
| **JSON** | Data format | `manifest.json`, JSON-LD | MDN "Working with JSON" |
| **JSON-LD / Schema.org** | Structured data so Google understands the business and product | `app/page.tsx` | schema.org/Product, Google "Structured data" |
| **Lenis** | Smooth scrolling library | `components/SmoothScroll.tsx` | github.com/darkroomengineering/lenis |
| **Media queries** ★ | CSS rules per screen size / orientation / motion preference | Responsive rules | MDN "Using media queries" |
| **Next.js (App Router)** ★ | React framework with server rendering and SEO built in | Whole site | nextjs.org/learn |
| **Node.js & npm** ★ | Runs JavaScript tools; installs packages | Build, dev server, scripts | nodejs.org/learn |
| **Performance / lazy loading** | Loading only what's needed, when needed | Later scenes load after intro, spread frame loading | web.dev/learn/performance |
| **Parallax** | Layers moving at different speeds for depth | Hero (`data-depth`) | Search "parallax pointer move" |
| **Pinned / sticky sections** ★ | `position: sticky` inside a tall section | Process + product scenes | MDN `position: sticky` |
| **Playwright** | Automated browser for screenshots and testing | Used to check layouts on many screen sizes | playwright.dev |
| **Razorpay** | Indian payment gateway (UPI, cards, netbanking) | Cart checkout, `app/api/razorpay/` | razorpay.com/docs |
| **Route handlers (Next.js API)** | Server code inside a Next.js app | `app/api/razorpay/*/route.ts` | nextjs.org/docs (Route Handlers) |
| **Scrollytelling** ★ | Telling a story step by step as the user scrolls | Process section | Search "scrollytelling" (The Pudding, NYT) |
| **React** ★ | UI library: components, state, effects | All `components/` | react.dev/learn |
| **React hooks** | `useState`, `useEffect`, `useRef`, custom hooks | Every component, `useFrameSequence` | react.dev/reference/react |
| **Reduced motion** | Respecting the user's OS setting to limit animation | Intro, scenes, Lenis off | MDN `prefers-reduced-motion` |
| **requestAnimationFrame** | Running code once per screen refresh | Lenis loop, intro pull-back | MDN |
| **Responsive design** ★ | One site that adapts to all screens | Whole layout | web.dev/learn/design |
| **SEO** ★ | Being found on search engines | See [08-seo.md](08-seo.md) | Google Search Central "SEO Starter Guide" |
| **SVG (advanced)** ★ | Vector graphics in code: gradients, patterns, filters, symbols, clip paths | ALL illustrations (`components/art/`) | MDN "SVG tutorial", "SVG filters", Sara Soueidan's articles |
| **TypeScript** ★ | JavaScript with types (catches mistakes early) | All `.ts`/`.tsx` files | typescriptlang.org/docs/handbook |
| **UX / UI design basics** | Hierarchy, whitespace, clear call to action | Minimal copy, big product, Order now | lawsofux.com |
| **Vercel / hosting** | Putting the site online | See [09-deploy.md](09-deploy.md) | vercel.com/docs |

- **Procedural textures**: value noise / fBm painted on a `<canvas>` and turned into data URLs (`lib/textures.ts`).
- **SVG filters**: `feTurbulence` + `feDisplacementMap` for rough edges, `feGaussianBlur` for motion blur and haze.

## Suggested learning path (for a beginner)

1. HTML + CSS basics → Flexbox + Grid → media queries
2. JavaScript basics → DOM events
3. Git + GitHub
4. React → hooks
5. TypeScript basics
6. Next.js tutorial (nextjs.org/learn)
7. Then read this project's docs 04 → 05 and change small things (see [12](12-how-to-change-things.md))
