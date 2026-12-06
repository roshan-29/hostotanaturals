"use client";

import { useEffect, useRef } from "react";
import { Chilli, CrateBack, CrateFront, Jar, Leaf, Mango, Shadow } from "./art/parts";
import { scrollToId } from "./SmoothScroll";
import { onScrollFrame, prefersReducedMotion } from "@/lib/scroll";

export default function Hero() {
  const stage = useRef<SVGSVGElement>(null);

  // Parallax: layers drift with the pointer (smoothed) and with scroll.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const svg = stage.current;
    if (!svg) return;
    const layers = Array.from(svg.querySelectorAll<SVGGElement>("[data-depth]"));
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const apply = () => {
      const sy = Math.min(window.scrollY, window.innerHeight);
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.setAttribute("transform", `translate(${(-x * 14 * d).toFixed(2)} ${(-y * 10 * d - sy * 0.08 * d).toFixed(2)})`);
      }
    };
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      apply();
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const off = onScrollFrame(apply);
    return () => {
      window.removeEventListener("pointermove", onMove);
      off();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">Homemade in Heggarni, Sirsi</p>
        <h1 id="hero-title" className="hero__title">
          Mango <em>Pickle</em>
        </h1>
        <p className="hero__kicker">Authentic Malnad Flavors</p>
        <p className="hero__sub">Hand-cut raw mangoes, pickled the South Indian way.</p>
        <div className="hero__row">
          <a href="#shop" className="pill pill--red" onClick={(e) => (e.preventDefault(), scrollToId("shop"))}>
            Shop pickles
          </a>
          <span className="badge">
            <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true">
              <path d="M7 0a7 7 0 0 0-7 7c0 5.2 7 11 7 11s7-5.8 7-11a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 7 4.4a2.6 2.6 0 0 1 0 5.2Z" fill="currentColor" />
            </svg>
            Heggarni, Sirsi, Karnataka
          </span>
        </div>
      </div>

      <div className="hero__art">
        <svg ref={stage} viewBox="0 0 800 640" role="img" aria-label="A wooden crate overflowing with raw green mangoes and red Byadagi chillies, with a jar of Hostota mango pickle in front.">
          <g data-depth="0.3">
            <Leaf x={70} y={150} s={1.3} r={-20} />
            <Leaf x={600} y={110} s={1.1} r={-160} />
            <g className="float">
              <circle cx="140" cy="90" r="4" fill="#C83E2B" opacity="0.5" />
              <circle cx="690" cy="220" r="3" fill="#F5A623" opacity="0.6" />
              <circle cx="250" cy="60" r="2.5" fill="#3A2410" opacity="0.5" />
            </g>
          </g>

          <g data-depth="0.6">
            <Shadow cx={400} cy={548} rx={300} ry={30} o={0.35} />
            <CrateBack x={130} y={330} w={540} h={210} />
            {/* overflowing pile */}
            <Mango x={200} y={300} s={0.95} r={-30} />
            <Mango x={300} y={262} s={1.05} r={12} />
            <Mango x={520} y={258} s={1.05} r={-14} />
            <Mango x={610} y={300} s={0.95} r={34} />
            <Chilli x={250} y={250} s={0.85} r={-62} />
            <Chilli x={575} y={238} s={0.8} r={58} />
            <Mango x={420} y={240} s={1.1} r={4} />
            <Chilli x={460} y={300} s={0.75} r={78} />
            <Mango x={250} y={330} s={1} r={-8} />
            <Mango x={555} y={330} s={1} r={20} />
            <CrateFront x={130} y={340} w={540} h={200} />
          </g>

          <g data-depth="1">
            <g transform="translate(300 300) scale(1)">
              <Jar title="Mango Pickle" sub="CUT MANGO · 250 G" />
            </g>
          </g>

          <g data-depth="1.4">
            <Shadow cx={120} cy={600} rx={60} ry={9} />
            <Mango x={120} y={560} s={0.75} r={-70} />
            <Shadow cx={690} cy={604} rx={70} ry={8} />
            <Chilli x={690} y={590} s={0.75} r={-84} />
            <Chilli x={710} y={572} s={0.65} r={-100} />
            <g className="wisps" aria-hidden="true">
              <path className="wisp" d="M360 200c-10-20 10-30 0-50s10-30 0-50" />
              <path className="wisp wisp--2" d="M470 196c-10-20 10-30 0-50s10-30 0-50" />
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
