"use client";

import { useState } from "react";
import ProductArt from "./ProductArt";
import { inr, useCart } from "@/lib/cart";
import { PRODUCTS, Product, SPICE_LABELS } from "@/lib/products";

export default function Shop() {
  return (
    <section id="shop" className="shop" aria-labelledby="shop-title">
      <header className="shop__head">
        <p className="eyebrow">Shop</p>
        <h2 id="shop-title" className="section-title">
          Small-batch, <em>made in Sirsi</em>
        </h2>
        <p className="shop__lede">Every jar is made by hand in small batches, with no artificial preservatives.</p>
      </header>
      <div className="cards">
        {PRODUCTS.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>
      <p className="shop__note">Prices shown are placeholders.</p>
    </section>
  );
}

function Card({ p }: { p: Product }) {
  const { add, setOpen } = useCart();
  const [variant, setVariant] = useState(p.defaultVariant);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const v = p.variants.find((x) => x.id === variant)!;

  const onAdd = () => {
    add(p.id, variant, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
    setOpen(true);
  };

  return (
    <article className="card" aria-labelledby={`t-${p.id}`}>
      <div className="card__art">
        <ProductArt art={p.art} />
      </div>
      <div className="card__body">
        <h3 id={`t-${p.id}`} className="card__name">
          {p.name}
          {p.kannada && (
            <span className="card__kn" lang="kn">
              {p.kannada}
            </span>
          )}
        </h3>
        <p className="card__short">{p.short}</p>
        <p className="card__desc">{p.description}</p>

        <div className="spice" aria-label={`Spice level: ${SPICE_LABELS[p.spice]} (${p.spice} of 5)`}>
          <span className="spice__label">Spice</span>
          <span className="spice__dots" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <svg key={n} viewBox="0 0 12 24" width="10" height="20" className={n <= p.spice ? "on" : ""}>
                <path d="M4 4c-2 6-1 12 1 16 1 2 3 3 4 3 0-4 1-10 0-15-1-3-2-5-3-5-1 0-2 0-2 1Z" />
                <path d="M5 4c0-2 1-3 3-4" stroke="currentColor" fill="none" strokeWidth="1.4" className="stem" />
              </svg>
            ))}
          </span>
          <span className="spice__word">{SPICE_LABELS[p.spice]}</span>
        </div>

        <div className="variants" role="radiogroup" aria-label="Pack size">
          {p.variants.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={x.id === variant}
              className={`variant ${x.id === variant ? "is-on" : ""}`}
              onClick={() => setVariant(x.id)}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div className="card__buy">
          <span className="card__price">{inr(v.price)}</span>
          <div className="stepper stepper--sm" role="group" aria-label="Quantity">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
              −
            </button>
            <output>{String(qty).padStart(2, "0")}</output>
            <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">
              +
            </button>
          </div>
        </div>
        <button type="button" className="pill pill--red card__add" onClick={onAdd}>
          {added ? "Added ✓" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
