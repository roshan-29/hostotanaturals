"use client";

import { useEffect, useRef, useState } from "react";
import ProductArt from "./ProductArt";
import { inr, useCart } from "@/lib/cart";
import { findItem } from "@/lib/products";

declare global {
  interface Window {
    Razorpay?: new (o: Record<string, unknown>) => { open: () => void; on: (e: string, f: (r: unknown) => void) => void };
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

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal, count, clear } = useCart();
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    document.documentElement.classList.add("is-locked");
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.documentElement.classList.remove("is-locked");
    };
  }, [open, setOpen]);

  const checkout = async () => {
    setStatus({ kind: "busy", text: "Opening secure checkout…" });
    try {
      const res = await fetch("api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines }),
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
        theme: { color: "#234F32" },
        handler: async (r: Record<string, string>) => {
          setStatus({ kind: "busy", text: "Confirming payment…" });
          const v = await fetch("api/razorpay/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
          const ok = v.ok && (await v.json()).ok;
          if (ok) clear();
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
    <div className={`drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="drawer__scrim" onClick={() => setOpen(false)} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" data-lenis-prevent>
        <header className="drawer__head">
          <h2 id="cart-title">
            Your cart <span>({count})</span>
          </h2>
          <button ref={closeRef} type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart">
            ✕
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            {status.kind === "ok" ? <p className="drawer__ok">{status.text}</p> : <p>Your cart is empty.</p>}
            <button type="button" className="pill pill--green" onClick={() => setOpen(false)}>
              Browse pickles
            </button>
          </div>
        ) : (
          <>
            <ul className="lines">
              {lines.map((l) => {
                const it = findItem(l.productId, l.variantId);
                if (!it) return null;
                return (
                  <li key={`${l.productId}-${l.variantId}`} className="line">
                    <div className="line__art">
                      <ProductArt art={it.product.art} compact />
                    </div>
                    <div className="line__info">
                      <p className="line__name">{it.product.name}</p>
                      <p className="line__meta">
                        {it.variant.label} · {inr(it.variant.price)}
                      </p>
                      <div className="line__row">
                        <div className="stepper stepper--sm" role="group" aria-label={`Quantity of ${it.product.name}`}>
                          <button type="button" onClick={() => setQty(l.productId, l.variantId, l.qty - 1)} aria-label="Decrease quantity">
                            −
                          </button>
                          <output>{String(l.qty).padStart(2, "0")}</output>
                          <button type="button" onClick={() => setQty(l.productId, l.variantId, l.qty + 1)} aria-label="Increase quantity">
                            +
                          </button>
                        </div>
                        <button type="button" className="link-btn" onClick={() => remove(l.productId, l.variantId)}>
                          Remove
                        </button>
                      </div>
                    </div>
                    <p className="line__total">{inr(it.variant.price * l.qty)}</p>
                  </li>
                );
              })}
            </ul>
            <footer className="drawer__foot">
              <div className="drawer__sum">
                <span>Subtotal</span>
                <strong>{inr(subtotal)}</strong>
              </div>
              <p className="drawer__fine">Delivery charges confirmed after checkout.</p>
              <button type="button" className="pill pill--red drawer__pay" onClick={checkout} disabled={status.kind === "busy"}>
                Checkout · {inr(subtotal)}
              </button>
              <p className={`drawer__status drawer__status--${status.kind}`} role="status">
                {status.text || " "}
              </p>
              <p className="drawer__secure">Secure payments by Razorpay · UPI, cards, netbanking</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
