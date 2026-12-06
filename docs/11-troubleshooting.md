# 11. Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Illustrations look flat or black | `Defs.tsx` not on the page (ids missing) | Make sure `<Defs />` is rendered in `app/page.tsx` |
| A scene jumps when scrolling | A value depends on time instead of `t` | Compute everything from `t` (see [05](05-scroll-animation.md)) |
| Checkout says "not switched on yet" | No Razorpay keys | Add keys to `.env.local` / hosting env vars |
| Checkout opens but fails | Wrong keys (test vs live) or amount | Check keys; check Razorpay dashboard logs |
| Cart has old items | Saved in the browser | Remove items, or clear site data |
| `npm run build` type error | TypeScript mistake | Read file + line in the error |
| Port 3000 in use | Another dev server | `npx next dev -p 3001` |
| Nav covers a section title | Sticky offset | `--nav-h` / `--nav-total` in `globals.css` |
