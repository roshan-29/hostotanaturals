"use client";

// The process stage: one real photograph, filmed by a virtual camera.
// Scroll position moves the camera between details of the photo (whole
// mangoes, cut pieces, spices, the barni, the jars). Small light effects
// (window glow, a moving light band, floating dust, oil glints) are layered
// in photo coordinates so they move with the picture.
import { useEffect, useRef, useState } from "react";
import { clamp, easeInOut, lerp } from "@/lib/anim";
import { Lens } from "./art/parts";

export const PHOTO = { src: "process/barni-table.webp", w: 736, h: 986 };

/** Camera focus per step: centre (fraction of photo) and zoom (1 = just covers the stage). */
const KEYS: [number, number, number][] = [
  [0.1, 0.7, 1.3], // whole raw mangoes
  [0.1, 0.84, 1.42], // cut mango pieces
  [0.5, 0.87, 1.3], // mustard, fenugreek, chillies
  [0.36, 0.4, 1.22], // barni of pickle in oil
  [0.74, 0.28, 1.28], // glass jar, sealed
];
const WIDE: [number, number, number] = [0.5, 0.5, 1];

function camera(pos: number): [number, number, number] {
  const i = Math.min(KEYS.length - 1, Math.floor(pos));
  const t = pos - i;
  const a = KEYS[i];
  const b = i < KEYS.length - 1 ? KEYS[i + 1] : WIDE;
  const start = i === KEYS.length - 1 ? 0.45 : 0.62;
  const k = easeInOut(clamp((t - start) / (1 - start)));
  const push = 0.04 * clamp(t / start); // slow push-in while holding
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2] + push, b[2], k)];
}

const GLINTS = [
  [196, 318, 0], [300, 300, 1.1], [252, 392, 2.3], [336, 372, 0.6], [170, 400, 1.8],
  [420, 760, 0.9], [560, 720, 2.6], [478, 806, 1.5], [590, 790, 0.3],
  [520, 236, 2], [584, 312, 1.2], [470, 360, 0.4], [586, 470, 2.8],
];
const MOTES = Array.from({ length: 16 }, (_, i) => {
  const h = (n: number) => (Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453) % 1;
  const a = (n: number) => Math.abs(h(n));
  return { x: 20 + a(1) * 320, y: 20 + a(2) * 420, r: 0.8 + a(3) * 1.8, d: 8 + a(4) * 10, delay: -a(5) * 18 };
});

export default function PhotoStage({ pos, label, reduced }: { pos: number; label: string; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [fx, fy, z] = reduced ? KEYS[Math.min(KEYS.length - 1, Math.floor(pos))] : camera(pos);
  const base = Math.max(box.w / PHOTO.w, box.h / PHOTO.h) || 1;
  const s = base * z;
  const tx = clamp(box.w / 2 - fx * PHOTO.w * s, box.w - PHOTO.w * s, 0);
  const ty = clamp(box.h / 2 - fy * PHOTO.h * s, box.h - PHOTO.h * s, 0);
  const sweep = (pos / KEYS.length) * 140 - 20; // light band crossing the table, in %

  return (
    <div className="photo-stage" ref={ref} role="img" aria-label={label}>
      <div className="photo-stage__cam" style={{ transform: `translate3d(${tx}px, ${ty}px, 0) scale(${s})` }}>
        <div className="photo-stage__hand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PHOTO.src} width={PHOTO.w} height={PHOTO.h} alt="" draggable={false} />
          <div className="photo-stage__window" />
          <div className="photo-stage__sweep" style={{ backgroundPosition: `${sweep}% 0` }} />
          <svg className="photo-stage__fx" viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true">
            {MOTES.map((m, i) => (
              <circle key={i} className="mote" cx={m.x} cy={m.y} r={m.r} style={{ animationDuration: `${m.d}s`, animationDelay: `${m.delay}s` }} />
            ))}
            {GLINTS.map(([x, y, d], i) => (
              <g key={i} className="glint-pt" transform={`translate(${x} ${y})`} style={{ animationDelay: `${-d}s` }}>
                <circle r="5" fill="url(#glint-grad)" />
                <path d="M-6 0H6M0-6V6" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" opacity="0.9" />
              </g>
            ))}
            <defs>
              <radialGradient id="glint-grad">
                <stop offset="0" stopColor="#fff" stopOpacity="1" />
                <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <svg className="photo-stage__lens" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
        <Lens />
      </svg>
    </div>
  );
}
