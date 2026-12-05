# 9. Deploy: put the site live

The site is a standard Next.js app, so any Next.js host works.

## Option A: Vercel (easiest)

1. Sign in at vercel.com with GitHub.
2. "Add New Project" → pick `roshan-29/hostotanaturals`.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` = your domain.
4. Deploy. Every push to `main` then redeploys automatically.
5. Add your domain under Project → Settings → Domains.

## Option B: any Node server (Hostinger VPS, Render, Railway…)

```bash
npm install
npm run build
npm start          # serves on port 3000; put it behind nginx or the host's proxy
```

## Before going live, check

- [ ] Real media added (no "PLACEHOLDER" boxes)
- [ ] Prices confirmed in `lib/products.ts`
- [ ] Order now connected to a real checkout
- [ ] Contact details in `components/Footer.tsx`
- [ ] `NEXT_PUBLIC_SITE_URL` set
- [ ] Tested on a real phone (Android + iPhone)

Deploying and spending money (hosting, domains, credits) needs the owner's OK first.
