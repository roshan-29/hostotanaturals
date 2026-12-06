"use client";

import { useEffect, useRef, useState } from "react";
import { useFrameSequence } from "./useFrameSequence";
import OrderBlock from "./OrderBlock";
import { PRODUCT_MEDIA } from "@/lib/media";
import { prefersReducedMotion, whenIntroDone } from "@/lib/scroll";

export default function Product() {
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 1024px)");
    const set = () => setStacked(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Jar fills and is sealed over the first 85% of the pin, then holds.
  useFrameSequence(canvasRef, pinRef, (m) => m.jar, { bg: "#A8161A", fg: "#FFF3DF" }, undefined, (p) => Math.min(1, p / 0.85));

  return (
    <section id="shop" data-theme="red" className={`product-section ${stacked ? "is-stacked" : ""}`} aria-label="Shop">
      <div className="pin pin--product" ref={pinRef}>
      <div className="pin__sticky product">
        <HangingMango />
        <div className="product__jar">
          <canvas ref={canvasRef} className="seq" role="img" aria-label="A glass jar fills with thick red mango pickle and a gold lid seals it." />
        </div>
        {!stacked && <OrderBlock />}
      </div>
      </div>
      {stacked && (
        <div className="product__after">
          <OrderBlock />
        </div>
      )}
    </section>
  );
}

function HangingMango() {
  const [mode, setMode] = useState<"wait" | "video" | "still" | "placeholder">("wait");
  useEffect(() => whenIntroDone(() => setMode(prefersReducedMotion() ? "still" : "video")), []);
  return (
    <div className="product__mango" aria-hidden="true">
      {mode === "video" && (
        <video className="product__mangoMedia" src={PRODUCT_MEDIA.mangoSway} autoPlay muted loop playsInline onError={() => setMode("placeholder")} />
      )}
      {mode === "still" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="product__mangoMedia" src={PRODUCT_MEDIA.mangoStill} alt="" onError={() => setMode("placeholder")} />
      )}
      {mode === "placeholder" && (
        <div className="product__mangoMedia ph ph--onred">
          <span className="ph__tag">Placeholder</span>
          <span className="ph__label">Hanging mango, gentle sway (loop)</span>
          <span className="ph__path">{PRODUCT_MEDIA.mangoSway}</span>
        </div>
      )}
    </div>
  );
}
