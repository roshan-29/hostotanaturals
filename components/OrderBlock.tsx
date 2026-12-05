"use client";

import { useState } from "react";
import { SIZES } from "@/lib/products";

type RazorpayOptions = Record<string, unknown>;
declare global {
  interface Window {
    Razorpay?: new (o: RazorpayOptions) => { open: () => void; on: (e: string, f: (r: unknown) => void) => void };
  }
}

type Status = { kind: "idle" | "busy" | "ok" | "error"; text: string };

let checkoutScript: Promise<void> | null = null;
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (!checkoutScript) {
    checkoutScript = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = () => resolve();
      s.onerror = () => {
        checkoutScript = null;
        reject(new Error("checkout_script"));
      };
      document.body.appendChild(s);
    });
  }
  return checkoutScript;
}

export default function OrderBlock() {
  const [size, setSize] = useState("250");
  const [qty, setQty] = useState(1);
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });

  const order = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ kind: "busy", text: "Opening secure checkout…" });
    try {
      const res = await fetch("api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size, qty }),
      });
      if ([404, 405, 501, 503].includes(res.status)) {
        setStatus({ kind: "error", text: "Online payment isn't switched on yet (Razorpay keys not added). Please contact us to order." });
        return;
      }
      if (!res.ok) throw new Error("order");
      const o = await res.json();
      await loadCheckout();
      const rzp = new window.Razorpay!({
        key: o.keyId,
        amount: o.amount,
        currency: o.currency,
        order_id: o.orderId,
        name: "Hostota Naturals",
        description: o.description,
        image: new URL("brand/hostota-logo.png", window.location.href).toString(),
        theme: { color: "#A8161A" },
        handler: async (r: Record<string, string>) => {
          setStatus({ kind: "busy", text: "Confirming payment…" });
          const v = await fetch("api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          });
          const ok = v.ok && (await v.json()).ok;
          setStatus(
            ok
              ? { kind: "ok", text: `Thank you! Payment received (ID ${r.razorpay_payment_id}). We'll be in touch about delivery.` }
              : { kind: "error", text: "We couldn't confirm the payment. If money was taken, please contact us with your payment ID." },
          );
        },
        modal: { ondismiss: () => setStatus({ kind: "idle", text: "" }) },
      });
      rzp.on("payment.failed", () => setStatus({ kind: "error", text: "Payment failed. No money was taken. Please try again." }));
      rzp.open();
      setStatus({ kind: "idle", text: "" });
    } catch {
      setStatus({ kind: "error", text: "Something went wrong opening checkout. Please try again." });
    }
  };

  return (
    <form className="order" onSubmit={order} aria-labelledby="shop-title">
      <p className="eyebrow">Small batch</p>
      <h2 id="shop-title" className="order__title">
        Raw Mango <em>Pickle</em>
      </h2>
      <p className="order__desc">
        Green mango, chilli, mustard and oil.
        <br />
        Made in small batches, sealed in glass.
      </p>

      <fieldset className="sizes">
        <legend className="sr-only">Choose a size</legend>
        {SIZES.map((s) => (
          <label key={s.id} className={`size ${size === s.id ? "is-selected" : ""}`}>
            <input type="radio" name="size" value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} className="sr-only" />
            <span className="size__label">{s.label}</span>
            <span className="size__price">₹{s.price}</span>
          </label>
        ))}
      </fieldset>

      <div className="order__row">
        <div className="stepper" role="group" aria-label="Quantity">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
            −
          </button>
          <output aria-live="polite">{String(qty).padStart(2, "0")}</output>
          <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">
            +
          </button>
        </div>
        <button type="submit" className="pill pill--cream order__cta" disabled={status.kind === "busy"}>
          Order now
        </button>
      </div>
      <p className={`order__note order__note--${status.kind}`} role="status">
        {status.text || " "}
      </p>
    </form>
  );
}
