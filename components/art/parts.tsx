import { useId } from "react";

export function Shadow({ cx, cy, rx, ry = rx * 0.16, o = 0.32 }: { cx: number; cy: number; rx: number; ry?: number; o?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#3b2a12" opacity={o} filter="url(#ao)" />;
}

const MANGOS = ["#s-mango", "#s-mango2", "#s-mango3"];
/** A mango. v picks one of three natural variants; sx/sy squash; blur = motion blur level 0-3. */
export function Mango({ x, y, s = 1, r = 0, o = 1, v = 0, sx = 1, sy = 1, blur = 0 }: { x: number; y: number; s?: number; r?: number; o?: number; v?: number; sx?: number; sy?: number; blur?: number }) {
  return (
    <use
      href={MANGOS[v % 3]}
      width={120 * s}
      height={150 * s}
      x={-60 * s}
      y={-80 * s}
      transform={`translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`}
      opacity={o}
      filter={blur ? `url(#mb${Math.min(3, blur)})` : undefined}
    />
  );
}
/** Deterministic pseudo-random 0..1 for index i (so frames never flicker). */
export const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export function Midi({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return <use href="#s-midi" width={70 * s} height={80 * s} x={-35 * s} y={-44 * s} transform={`translate(${x} ${y}) rotate(${r})`} />;
}
export function Chilli({ x, y, s = 1, r = 0, o = 1 }: { x: number; y: number; s?: number; r?: number; o?: number }) {
  return <use href="#s-chilli" width={40 * s} height={180 * s} x={-20 * s} y={-90 * s} transform={`translate(${x} ${y}) rotate(${r})`} opacity={o} />;
}
const CUBES = ["#s-cube", "#s-cube2", "#s-cube3"];
export function Cube({ x, y, s = 1, r = 0, o = 1, v = 0 }: { x: number; y: number; s?: number; r?: number; o?: number; v?: number }) {
  return <use href={CUBES[v % 3]} width={40 * s} height={40 * s} x={-20 * s} y={-20 * s} transform={`translate(${x} ${y}) rotate(${r})`} opacity={o} />;
}

/** The set: lime-plaster wall, old teak table, soft window light, vignette and film grain. */
export function Backdrop({ table = 440 }: { table?: number }) {
  return (
    <g>
      <rect x="-200" y="-200" width="1400" height={table + 200} fill="url(#t-plaster)" />
      <rect x="-200" y="-200" width="1400" height={table + 200} fill="url(#g-window)" />
      <g opacity="0.22" filter="url(#haze)">
        <path d="M80 -40 L300 -40 L520 440 L240 440 Z" fill="#FFF6DE" />
        <path d="M360 -40 L460 -40 L700 440 L590 440 Z" fill="#FFF6DE" />
      </g>
      <rect x="-200" y={table} width="1400" height={640 - table + 200} fill="url(#t-table)" />
      <rect x="-200" y={table} width="1400" height={640 - table + 200} fill="url(#g-tabletop)" />
      <rect x="-200" y={table - 1} width="1400" height="3" fill="#F7D9A8" opacity="0.5" />
      <rect x="-200" y={table - 14} width="1400" height="14" fill="#000" opacity="0.06" filter="url(#blur-soft)" />
    </g>
  );
}
/** Over everything: vignette + grain so the frame reads like a photograph. */
export function Lens() {
  return (
    <g pointerEvents="none">
      <rect x="-200" y="-200" width="1400" height="1040" fill="url(#g-vignette)" />
      <rect x="-200" y="-200" width="1400" height="1040" fill="url(#t-grain)" style={{ mixBlendMode: "overlay" }} opacity="0.55" />
    </g>
  );
}
export function Leaf({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return <use href="#s-leaf" width={80 * s} height={40 * s} x={0} y={-20 * s} transform={`translate(${x} ${y}) rotate(${r})`} />;
}

/** Hostota label (drawn flat, shaded to look wrapped round the glass). */
function Label({ title, sub, wrap = 1 }: { title: string; sub?: string; wrap?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <g transform={`translate(100 0) scale(${Math.max(0.001, wrap)} 1) translate(-100 0)`} opacity={wrap > 0.01 ? 1 : 0}>
      <defs>
        <linearGradient id={`ls${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0" />
          <stop offset="0.8" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <rect x="34" y="122" width="132" height="98" rx="6" fill="url(#g-label)" />
      <rect x="40" y="128" width="120" height="86" rx="4" fill="none" stroke="#234F32" strokeWidth="2" />
      <use href="#s-leaf" width="18" height="9" x="0" y="-4.5" transform="translate(98 142) rotate(-35)" />
      <use href="#s-leaf" width="16" height="8" x="0" y="-4" transform="translate(100 143) rotate(-150)" />
      <text x="100" y="166" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="22" fill="#234F32">
        Hostota
      </text>
      <text x="100" y="179" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontWeight="800" fontSize="8" letterSpacing="2.4" fill="#234F32">
        NATURALS
      </text>
      <rect x="40" y="186" width="120" height="22" fill="#234F32" />
      <text x="100" y="200" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontWeight="800" fontSize="8" letterSpacing="1.2" fill="#F6F3EB">
        {title.toUpperCase()}
      </text>
      {sub && (
        <text x="100" y="218" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontWeight="700" fontSize="6" letterSpacing="1" fill="#C83E2B">
          {sub}
        </text>
      )}
      <rect x="34" y="122" width="132" height="98" rx="6" fill={`url(#ls${id})`} />
    </g>
  );
}

/** Premium glass jar, 200×270 local units. */
export function Jar({
  fill = 1,
  kind = "cut",
  lidY = 0,
  lidTurn = 0,
  label = 1,
  title = "Mango Pickle",
  sub,
  glint = true,
}: {
  fill?: number;
  kind?: "cut" | "midi";
  lidY?: number;
  lidTurn?: number;
  label?: number;
  title?: string;
  sub?: string;
  glint?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const body = "M30 54h140q24 0 24 26v156q0 30-30 30H36q-30 0-30-30V80q0-26 24-26Z";
  const top = 262 - fill * 196;
  return (
    <g>
      <defs>
        <clipPath id={`jc${id}`}>
          <path d={body} />
        </clipPath>
      </defs>
      <Shadow cx={100} cy={266} rx={96} ry={13} o={0.38} />
      {/* contents */}
      <g clipPath={`url(#jc${id})`}>
        <rect x="0" y="0" width="200" height="270" fill="#FFFDF7" opacity="0.3" />
        {fill > 0.001 && (
          <>
            <rect x="0" y={top} width="200" height={270 - top} fill={kind === "midi" ? "url(#p-midichunks)" : "url(#p-chunks)"} />
            <rect x="0" y={top} width="200" height={270 - top} fill="url(#g-pickle)" opacity="0.18" />
            <rect x="0" y={top} width="14" height={270 - top} fill="#3a0a05" opacity="0.35" />
            <rect x="186" y={top} width="14" height={270 - top} fill="#3a0a05" opacity="0.35" />
            <path d={`M0 ${top - 4} Q30 ${top - 9} 60 ${top - 3} T120 ${top - 5} T200 ${top - 2} V${top + 10} H0Z`} fill="url(#g-oilpool)" />
            <path d={`M10 ${top - 5} Q40 ${top - 9} 70 ${top - 4}`} stroke="#FFF1C4" strokeWidth="2" fill="none" opacity="0.8" />
          </>
        )}
      </g>
      {/* glass */}
      <path d={body} fill="url(#g-glass)" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" filter="url(#inner-glow)" />
      <rect x="18" y="86" width="9" height="160" rx="4.5" fill="#fff" opacity="0.75" />
      <rect x="31" y="96" width="3" height="120" rx="1.5" fill="#fff" opacity="0.5" />
      <rect x="176" y="92" width="5" height="140" rx="2.5" fill="#fff" opacity="0.45" />
      {glint && <rect className="glint" x="40" y="60" width="16" height="200" fill="#fff" opacity="0" transform="skewX(-12)" />}
      <Label title={title} sub={sub} wrap={label} />
      {/* neck */}
      <rect x="28" y="38" width="144" height="20" rx="6" fill="url(#g-glass)" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      {/* lid */}
      <g transform={`translate(0 ${lidY})`} filter="url(#small-shadow)">
        <rect x="20" y="6" width="160" height="38" rx="9" fill="url(#g-lid)" />
        <rect x="20" y="12" width="160" height="28" fill="url(#p-ridges)" transform={`translate(${(lidTurn % 7) - 3.5} 0)`} clipPath={`url(#lc${id})`} />
        <clipPath id={`lc${id}`}>
          <rect x="20" y="6" width="160" height="38" rx="9" />
        </clipPath>
        <rect x="26" y="9" width="148" height="5" rx="2.5" fill="#ffffff" opacity="0.28" />
        <rect x="20" y="38" width="160" height="6" rx="3" fill="#0E2416" opacity="0.5" />
      </g>
    </g>
  );
}

/** Kraft stand-up pouch with green Hostota label, 200×270 local units. */
export function Pouch({ title = "Pulav Powder", sub }: { title?: string; sub?: string }) {
  const shape = "M28 24h144l10 222q0 18-18 18H36q-18 0-18-18Z";
  return (
    <g>
      <Shadow cx={100} cy={266} rx={92} ry={12} o={0.36} />
      <path d={shape} fill="url(#g-kraft)" />
      <path d={shape} fill="url(#p-fiber)" />
      <path d="M150 24h22l10 222q0 18-18 18h-6q12-4 12-20Z" fill="#6E4E30" opacity="0.25" />
      <path d="M28 24h20l-8 222q0 12 6 18h-10q-18 0-18-18Z" fill="#fff" opacity="0.12" />
      <rect x="28" y="22" width="144" height="22" fill="url(#g-kraft-dark)" />
      <path d="M28 44h144" stroke="#5E4128" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
      <path d="M36 56h128" stroke="#7E5B3E" strokeWidth="2" opacity="0.4" />
      <rect x="42" y="86" width="116" height="120" rx="8" fill="#234F32" />
      <rect x="48" y="92" width="104" height="108" rx="5" fill="none" stroke="#F6F3EB" strokeWidth="1.2" opacity="0.7" />
      <use href="#s-leaf" width="18" height="9" x="0" y="-4.5" transform="translate(98 106) rotate(-35)" />
      <use href="#s-leaf" width="16" height="8" x="0" y="-4" transform="translate(100 107) rotate(-150)" />
      <text x="100" y="134" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="22" fill="#F6F3EB">
        Hostota
      </text>
      <text x="100" y="147" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontWeight="800" fontSize="8" letterSpacing="2.4" fill="#F6F3EB">
        NATURALS
      </text>
      <text x="100" y="172" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontWeight="800" fontSize="9" letterSpacing="1.2" fill="#F2C66D">
        {title.toUpperCase()}
      </text>
      {sub && (
        <text x="100" y="188" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontWeight="700" fontSize="6.5" letterSpacing="1" fill="#F6F3EB" opacity="0.85">
          {sub}
        </text>
      )}
      <rect className="glint" x="60" y="30" width="12" height="220" fill="#fff" opacity="0" transform="skewX(-10)" />
    </g>
  );
}

/** Woven bamboo basket. Back and front are drawn separately so things can sit inside. */
export function BasketBack({ x, y, w }: { x: number; y: number; w: number }) {
  return <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.1} fill="#6B4C1E" />;
}
export function BasketFront({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const l = x - w / 2, r = x + w / 2;
  const d = `M${l} ${y} Q${x} ${y + w * 0.2} ${r} ${y} L${r - w * 0.1} ${y + h} Q${x} ${y + h + w * 0.08} ${l + w * 0.1} ${y + h} Z`;
  return (
    <g filter="url(#rough)">
      <path d={d} fill="url(#p-weave)" />
      <path d={d} fill="url(#g-wood-dark)" opacity="0.18" />
      <path d={`M${l} ${y} Q${x} ${y + w * 0.2} ${r} ${y}`} stroke="#8A6428" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d={`M${l} ${y - 2} Q${x} ${y + w * 0.18} ${r} ${y - 2}`} stroke="#E8CB8A" strokeWidth="2.5" fill="none" opacity="0.7" />
    </g>
  );
}

/** Rustic wooden crate: back panel and front slats. */
export function CrateBack({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x + 10} y={y - 26} width={w - 20} height={h * 0.5} fill="url(#g-wood-dark)" />
      <rect x={x + 10} y={y - 26} width={w - 20} height={h * 0.5} fill="url(#p-woodgrain)" />
    </g>
  );
}
export function CrateFront({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const slat = (h - 12) / 3;
  return (
    <g filter="url(#soft-shadow)">
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x} y={y + i * (slat + 6)} width={w} height={slat} rx="3" fill="url(#g-wood)" />
          <rect x={x} y={y + i * (slat + 6)} width={w} height={slat} rx="3" fill="url(#p-woodgrain)" />
          <rect x={x} y={y + i * (slat + 6)} width={w} height="3" fill="#E6B47A" opacity="0.55" />
        </g>
      ))}
      <rect x={x - 6} y={y - 30} width="26" height={h + 34} rx="3" fill="url(#g-wood)" />
      <rect x={x + w - 20} y={y - 30} width="26" height={h + 34} rx="3" fill="url(#g-wood)" />
      <rect x={x - 6} y={y - 30} width="26" height={h + 34} rx="3" fill="url(#p-woodgrain)" transform={`rotate(90 ${x + 7} ${y + h / 2})`} opacity="0.4" />
      {[y - 18, y + h - 10].map((yy) => [x + 7, x + w - 7].map((xx) => <circle key={`${xx}-${yy}`} cx={xx} cy={yy} r="3" fill="#4A3315" />))}
    </g>
  );
}

/** Kraft gift box with green band. Parts drawn separately so a jar can slide in. */
export function BoxBack({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x + 8} y={y - 18} width={w - 16} height={h + 18} fill="url(#g-kraft-dark)" />;
}
export function BoxFront({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g filter="url(#soft-shadow)">
      <rect x={x} y={y} width={w} height={h} rx="4" fill="url(#g-kraft)" />
      <rect x={x} y={y} width={w} height={h} rx="4" fill="url(#p-fiber)" />
      <rect x={x} y={y + h * 0.38} width={w} height={h * 0.22} fill="#234F32" />
      <rect x={x + w / 2 - 54} y={y + h * 0.3} width="108" height={h * 0.38} rx="5" fill="#F6F3EB" stroke="#234F32" strokeWidth="2" />
      <text x={x + w / 2} y={y + h * 0.49} textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="20" fill="#234F32">
        Hostota
      </text>
      <text x={x + w / 2} y={y + h * 0.6} textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontWeight="800" fontSize="7" letterSpacing="2.2" fill="#234F32">
        NATURALS
      </text>
      <rect x={x} y={y} width={w} height="4" fill="#E8CFA6" opacity="0.6" />
    </g>
  );
}
export function BoxLid({ x, y, w, open }: { x: number; y: number; w: number; open: number }) {
  // open: 1 = lid standing up behind the box, 0 = closed on top.
  const ang = -100 * open;
  return (
    <g transform={`rotate(${ang} ${x + w} ${y})`} filter="url(#small-shadow)">
      <rect x={x - 6} y={y - 22} width={w + 12} height="24" rx="4" fill="url(#g-kraft)" />
      <rect x={x - 6} y={y - 22} width={w + 12} height="24" rx="4" fill="url(#p-fiber)" />
      <rect x={x + w / 2 - 14} y={y - 22} width="28" height="24" fill="#234F32" />
    </g>
  );
}
