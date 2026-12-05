# 13. Payments with Razorpay

"Order now" opens **Razorpay Checkout** (UPI, cards, netbanking, wallets).

## How it works

```
Browser (OrderBlock.tsx)                 Server (app/api/razorpay/…)            Razorpay
1. Click Order now  ── size + qty ──▶  order/route.ts works out the price  ──▶  creates an order
                    ◀── order id ────  (from lib/products.ts, never trusted
                                        from the browser)
2. checkout.js opens the payment popup ───────────────────────────────────────▶ customer pays
3. Payment result   ── ids + signature ▶ verify/route.ts checks the HMAC
                    ◀── ok / not ok ───  signature with the secret key
4. Thank-you message shown
```

- The **key secret** stays on the server only (environment variable). It is never sent to the browser or committed.
- The price is calculated on the server, so nobody can change it in the browser.
- The signature check stops fake "payment successful" messages.

## Setup

1. Create a Razorpay account (razorpay.com) and finish KYC for live payments.
2. Dashboard → Account & Settings → API Keys → generate **Test** keys first.
3. Copy `.env.example` to `.env.local` and fill in:
   ```
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   ```
4. `npm run dev`, click Order now, and pay with Razorpay's test card or UPI details (see Razorpay docs "Test card details").
5. When going live, add the **Live** keys as environment variables on the hosting service (e.g. Vercel → Settings → Environment Variables). Never put them in the code.

Without keys, Order now shows: "Online payment isn't switched on yet…". That is also what you see in the static preview.

## Still to do (before real sales)

- **Delivery address:** basic Razorpay Checkout collects phone and email only. Either enable Razorpay Magic Checkout (collects addresses) or add an address form before payment.
- **Save orders:** in `app/api/razorpay/verify/route.ts`, after `ok`, save the order (database, Google Sheet, or email to the shop).
- **Webhook (recommended):** add a Razorpay webhook (`payment.captured`) so orders are recorded even if the customer closes the browser.
- Shipping charges and GST, if needed.

## Hosting note

Payments need the API routes, so the site must run on a host that supports
Next.js server routes (Vercel, Render, a Node server). A purely static export
(like the preview) cannot take payments.
