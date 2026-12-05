"use client";

import { useEffect, useRef, useState } from "react";
import { SCENES } from "./art/scenes";
import { Backdrop, Lens } from "./art/parts";
import { clamp } from "@/lib/anim";
import { onScrollFrame, prefersReducedMotion, sectionProgress } from "@/lib/scroll";

const STEPS = [
  { short: "Harvest", title: "Harvesting & sorting", text: "Tender green mangoes, picked by hand and sorted into woven bamboo baskets." },
  { short: "Chop", title: "Washing & chopping", text: "Washed, wiped completely dry and hand-cut into neat, skin-on chunks." },
  { short: "Spices", title: "Roasting & grinding", text: "Byadagi chillies, mustard, fenugreek and turmeric, slow-roasted and ground into masala." },
  { short: "Oil & cure", title: "Oil tempering & curing", text: "Spiced mangoes bathed in cold-pressed oil, then cured in a ceramic barni." },
  { short: "Jar & box", title: "Jarring & boxing", text: "Filled into glass jars, sealed airtight, labelled and boxed in kraft for delivery." },
];
const N = STEPS.length;
const FADE = 0.08; // dissolve between steps, in step units

export default function Process() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [picked, setPicked] = useState(0);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const set = () => setNarrow(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const r = prefersReducedMotion();
    setReduced(r);
    if (r) return;
    const el = pinRef.current!;
    const update = () => setP(sectionProgress(el));
    update();
    return onScrollFrame(update);
  }, []);

  // Position along the 5 steps (0..5). Reduced motion: finished frame of the chosen step.
  const pos = reduced ? picked + 1 - 1e-6 : clamp(p * N, 0, N - 1e-6);
  const active = Math.min(N - 1, Math.floor(pos));

  const jump = (i: number) => {
    if (reduced) return setPicked(i);
    const el = pinRef.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const y = top + travel * ((i + 0.04) / N);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="process" className="process-section" aria-labelledby="process-title">
      <div className={`pin ${reduced ? "pin--static" : "pin--process"}`} ref={pinRef}>
        <div className="pin__sticky process">
          <header className="process__head">
            <p className="eyebrow">Our process</p>
            <h2 id="process-title" className="process__title">
              From the tree <em>to your table</em>
            </h2>
          </header>

          <ol className="pills" aria-label="Steps">
            {STEPS.map((s, i) => {
              const fillPct = clamp(pos - i) * 100;
              return (
                <li key={s.short}>
                  <button
                    type="button"
                    className={`pill-step ${i === active ? "is-active" : ""} ${i < active ? "is-done" : ""}`}
                    onClick={() => jump(i)}
                    aria-current={i === active ? "step" : undefined}
                  >
                    <span className="pill-step__num">{i + 1}</span>
                    <span className="pill-step__label">{s.short}</span>
                    <span className="pill-step__bar" aria-hidden="true">
                      <span style={{ width: `${fillPct}%` }} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="process__stage">
            <svg viewBox={narrow ? "80 40 860 560" : "0 0 1000 640"} role="img" aria-label={`${STEPS[active].title}: ${STEPS[active].text}`}>
              <Backdrop />
              {SCENES.map((Scene, i) => {
                const local = pos - i;
                if (local < -FADE || local > 1 + FADE) return null;
                const fadeIn = i === 0 ? 1 : clamp((local + FADE) / (2 * FADE));
                const fadeOut = i === N - 1 ? 1 : clamp((1 + FADE - local) / (2 * FADE));
                const o = fadeIn * fadeOut;
                const visible = reduced ? i === active : true;
                if (!visible) return null;
                return (
                  <g key={i} opacity={reduced ? 1 : o}>
                    <Scene t={clamp(local)} />
                  </g>
                );
              })}
              <Lens />
            </svg>
          </div>

          <div className="process__caption" aria-live="polite">
            <p className="process__step">
              Step {active + 1} of {N}
            </p>
            <h3>{STEPS[active].title}</h3>
            <p>{STEPS[active].text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
