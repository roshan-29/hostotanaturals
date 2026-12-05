"use client";

import { useState } from "react";

import { SIZES } from "@/lib/products";

export default function OrderBlock() {
  const [size, setSize] = useState("250");
  const [qty, setQty] = useState(1);
  const [sent, setSent] = useState(false);

  const order = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: wire to checkout / WhatsApp / payment gateway once chosen.
    setSent(true);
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
        <button type="submit" className="pill pill--cream order__cta">
          Order now
        </button>
      </div>
      <p className="order__note" role="status">
        {sent ? "Thank you. Online ordering opens soon (placeholder: checkout not connected yet)." : " "}
      </p>
    </form>
  );
}
