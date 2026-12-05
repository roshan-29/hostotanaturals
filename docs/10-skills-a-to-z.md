# 10. Skills and tools used, A to Z

Every skill a new person needs to understand and work on this site, with what
it is, where it's used here, and where to learn it. ★ = learn this first.

| Skill / tool | What it is | Where used here | Learn |
|---|---|---|---|
| **Accessibility (a11y)** | Making sites usable for everyone (keyboard, screen readers, reduced motion) | Radio size cards, aria labels, focus outline, reduced motion | web.dev/learn/accessibility |
| **AI image & video generation** | Creating photoreal media from prompts, editing stills, start/end-frame video | All footage (`work/media-prompts.md`) | Tool docs (Higgsfield, Kling, Veo, Runway) |
| **Aspect ratio** | Width:height of a frame (16:9, 4:5, 2:3) | Stages and media sizes | MDN `aspect-ratio` |
| **Canvas 2D API** ★ | Drawing images/pixels with JavaScript | `lib/frameSequence.ts` draws frames | MDN "Canvas tutorial" |
| **Colour grading** | Adjusting video colours so the backdrop matches the page exactly | Media pipeline | DaVinci Resolve (free) basics |
| **Container queries (`cqw`, `cqi`)** | CSS sizes relative to a container, not the screen | Intro stage and title size | MDN "Container queries" |
| **CSS** ★ | Styling language for the web | `app/globals.css` | web.dev/learn/css |
| **CSS custom properties (variables)** | `--red`, `--title-top` etc. | Colours, intro tuning | MDN "Using CSS custom properties" |
| **CSS Grid & Flexbox** ★ | Layout systems | Nav, process, product, order layouts | cssgridgarden.com, flexboxfroggy.com |
| **CSS transitions** | Smooth change between two states | Title rise, nav hide/flip | MDN "CSS transitions" |
| **Easing** | The speed curve of motion (`cubic-bezier`) | `--ease`, the pull-back | easings.net |
| **Events (DOM)** | Listening for scroll, wheel, touch, keys, media events | Scroll lock, video end, intro-done | MDN "Events" |
| **ffmpeg** | Command-line video tool | `npm run frames` turns clips into WebP frames | ffmpeg.org docs, "ffmpeg extract frames" |
| **Frame sequences** ★ | Video as numbered images, drawn by scroll | Process + jar scenes | Search "Apple AirPods scroll animation canvas" |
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
| **Pinned / sticky sections** ★ | `position: sticky` inside a tall section | Process + product scenes | MDN `position: sticky` |
| **Playwright** | Automated browser for screenshots and testing | Used to check layouts on many screen sizes | playwright.dev |
| **Prompt writing for media** | Describing shots like a cinematographer: lens, light, backdrop, motion | `work/media-prompts.md` | Tool guides |
| **React** ★ | UI library: components, state, effects | All `components/` | react.dev/learn |
| **React hooks** | `useState`, `useEffect`, `useRef`, custom hooks | Every component, `useFrameSequence` | react.dev/reference/react |
| **Reduced motion** | Respecting the user's OS setting to limit animation | Intro, scenes, Lenis off | MDN `prefers-reduced-motion` |
| **requestAnimationFrame** | Running code once per screen refresh | Lenis loop, intro pull-back | MDN |
| **Responsive design** ★ | One site that adapts to all screens | Whole layout | web.dev/learn/design |
| **SEO** ★ | Being found on search engines | See [08-seo.md](08-seo.md) | Google Search Central "SEO Starter Guide" |
| **SVG** | Vector graphics in code | Mango logo, step icons, pin icon | MDN "SVG tutorial" |
| **TypeScript** ★ | JavaScript with types (catches mistakes early) | All `.ts`/`.tsx` files | typescriptlang.org/docs/handbook |
| **UX / UI design basics** | Hierarchy, whitespace, clear call to action | Minimal copy, big product, Order now | lawsofux.com |
| **Vercel / hosting** | Putting the site online | See [09-deploy.md](09-deploy.md) | vercel.com/docs |
| **WebP** | Small, high-quality image format | All frames and stills | web.dev "Serve images in modern formats" |

## Suggested learning path (for a beginner)

1. HTML + CSS basics → Flexbox + Grid → media queries
2. JavaScript basics → DOM events
3. Git + GitHub
4. React → hooks
5. TypeScript basics
6. Next.js tutorial (nextjs.org/learn)
7. Then read this project's docs 04 → 05 and change small things (see [12](12-how-to-change-things.md))
