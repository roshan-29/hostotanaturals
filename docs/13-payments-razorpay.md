# 13. Cart and payments with Razorpay

## Flow

```
Shop card → Add to cart → Cart drawer → Checkout
Browser                               Server (app/api/razorpay/…)                Razorpay
1. Checkout ── cart lines ─────────▶ order/route.ts prices every line from   ──▶ creates order
             ◀── order id, amount ── lib/products.ts (never trusts the browser)
2. checkout.js opens the payment popup (UPI, cards, netbanking, wallets) ───────▶ customer pays
3. Result ── ids + signature ───────▶ verify/route.ts checks the HMAC signature
             ◀── ok ─────────────────
4. Cart cleared, thank-you message
```

- The **key secret** is only on the server (environment variable). Never committed.
- Each cart line is checked (known product and size, quantity 1–99, at most 20 lines).

## Setup
1. Create a Razorpay account; finish KYC for live payments.
2. Dashboard → Account & Settings → API Keys → generate **Test** keys.
3. Copy `.env.example` to `.env.local`:
   ```
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   ```
4. `npm run dev`, add items, Checkout, pay with Razorpay test details.
5. Going live: put **Live** keys in the hosting service's environment variables.

Without keys the drawer shows "Online payment isn't switched on yet…" (also in the static preview).

## Still to do before real sales
- **Delivery address**: enable Razorpay Magic Checkout, or add an address step before payment.
- **Save paid orders** in `verify/route.ts` (database, Google Sheet or email to the shop).
- **Webhook** `payment.captured` so orders are recorded even if the browser closes.
- Delivery charges / GST if needed.

## Hosting
Payments need the server routes, so host on something that runs Next.js servers (Vercel, Render, a Node server).
