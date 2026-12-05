"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToId } from "./SmoothScroll";
import { onScrollFrame } from "@/lib/scroll";

const LINKS = [
  { id: "process", label: "Our process" },
  { id: "shop", label: "Shop" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [theme, setTheme] = useState<"cream" | "red">("cream");
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      // Slide away on scroll down, return on scroll up (always shown near top).
      if (y < 80) setHidden(false);
      else if (y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;

      // Flip colours to suit the section under the bar.
      const probe = 36;
      const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          setTheme(s.dataset.theme === "red" ? "red" : "cream");
          break;
        }
      }
    };
    update();
    return onScrollFrame(update);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <header className={`nav nav--on-${theme} ${hidden ? "nav--hidden" : ""}`}>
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
      <a href="#shop" className="pill nav__cta" onClick={go("shop")}>
        Order now
      </a>
    </header>
  );
}
