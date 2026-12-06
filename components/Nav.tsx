"use client";

import { useEffect, useState } from "react";
import { scrollToId } from "./SmoothScroll";
import { useCart } from "@/lib/cart";
import { onScrollFrame } from "@/lib/scroll";

const LINKS = [
  { id: "process", label: "Our process" },
  { id: "shop", label: "Shop" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    return onScrollFrame(update);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <a href="#top" className="nav__logo" onClick={go("top")} aria-label="Hostota Naturals, back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="brand/hostota-logo.png" alt="Hostota Naturals" width={92} height={50} />
      </a>
      <nav aria-label="Main" className="nav__links">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={go(l.id)}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav__right">
        <button type="button" className="cart-btn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          {count > 0 && <span className="cart-btn__count">{count}</span>}
        </button>
        <a href="#shop" className="pill pill--red nav__cta" onClick={go("shop")}>
          Order now
        </a>
      </div>
    </header>
  );
}
