"use client";

import { useRef, useState } from "react";
import { useFrameSequence } from "./useFrameSequence";

const STEPS = [
  { label: "Picked green", icon: <MangoIcon /> },
  { label: "Cut fresh", icon: <KnifeIcon /> },
  { label: "Spiced and oiled", icon: <ChilliIcon /> },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useFrameSequence(canvasRef, sectionRef, (m) => m.process, { bg: "#A8161A", fg: "#FFF3DF" }, setP);

  // Step thresholds follow the three clips (leap+slice, land, spice pour).
  const active = p < 0.36 ? 0 : p < 0.64 ? 1 : 2;
  const fill = Math.min(1, p / 0.92);

  return (
    <section id="process" ref={sectionRef} data-theme="red" className="pin pin--process" aria-labelledby="process-title">
      <div className="pin__sticky process">
        <div className="process__copy">
          <p className="eyebrow">How it&rsquo;s made</p>
          <h2 id="process-title" className="process__title">
            From the crate
            <br />
            to the <em>spice</em>.
          </h2>
          <ol className="steps" style={{ ["--fill" as string]: fill }}>
            <span className="steps__track" aria-hidden="true">
              <span className="steps__fill" />
            </span>
            {STEPS.map((s, i) => (
              <li key={s.label} className={`steps__item ${i <= active ? "is-on" : ""} ${i === active ? "is-current" : ""}`}>
                <span className="steps__icon">{s.icon}</span>
                <span className="steps__label">{s.label}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="process__media">
          <canvas ref={canvasRef} className="seq" role="img" aria-label="Raw mangoes are sliced into skin-on cubes, then chilli powder, salt, mustard seeds and oil are poured over them." />
        </div>
      </div>
    </section>
  );
}

function MangoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 7.5c-3.9.3-6.8 3.8-6.4 8 .3 3.7 3.2 6.3 6.8 6.1 4.6-.2 7.7-4.2 7.1-8.6-.2-1.6-1-2.7-2.2-3.3-1-.4-1.8-.7-2.6-1.5-.6-.5-1.3-.8-2.7-.7Z" />
      <path d="M12 7.6c0-1.5.5-2.8 1.3-3.8M13.6 4.6c1.2-2.1 3.7-3.2 6.4-2.6-.6 2.6-3.2 4.3-6.4 3.9" />
    </svg>
  );
}
function KnifeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 3.5 9 15l-2.5-2.5C10 7 15 4.5 20.5 3.5Z" />
      <path d="m9 15-4.6 4.6a1.4 1.4 0 0 1-2-2L7 13" />
    </svg>
  );
}
function ChilliIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 7.5c1.6 1.3 1.9 3.5.8 5.6-2.2 4.2-7.2 7.6-13.3 8.4 3.6-2.5 6.1-5.6 7.3-9.1.7-2.2 1.8-4.2 3.2-4.9.7-.4 1.4-.4 2 0Z" />
      <path d="M16.6 7.3c.3-1.7 1.3-3 2.9-3.8M19.5 3.5l1.5 1" />
    </svg>
  );
}
