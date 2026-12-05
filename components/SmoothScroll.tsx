"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { emitScrollFrame, prefersReducedMotion } from "@/lib/scroll";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    const onResize = () => emitScrollFrame();
    window.addEventListener("resize", onResize);

    if (prefersReducedMotion()) {
      window.addEventListener("scroll", emitScrollFrame, { passive: true });
      emitScrollFrame();
      return () => {
        window.removeEventListener("scroll", emitScrollFrame);
        window.removeEventListener("resize", onResize);
      };
    }

    // Native scroll as well, so anything that moves the page (anchors, tests,
    // keyboard while Lenis is stopped) still updates every scene.
    window.addEventListener("scroll", emitScrollFrame, { passive: true });
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: 0 } });
    window.__lenis = lenis;
    lenis.on("scroll", emitScrollFrame);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    emitScrollFrame();

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
      window.removeEventListener("scroll", emitScrollFrame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return null;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}
