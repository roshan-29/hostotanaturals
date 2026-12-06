// The five process scenes. Each is a pure function of t (0..1): the same t
// always draws the same frame, so scrolling back plays it in reverse.
// Realism comes from natural variation (hash), gravity, squash on impact,
// motion blur on fast movement, and textured materials from Defs.
import { BasketBack, BasketFront, BoxBack, BoxFront, BoxLid, Chilli, Cube, hash, Jar, Leaf, Mango, Shadow } from "./parts";
import { clamp, drop, easeInOut, easeOut, lerp, seg } from "@/lib/anim";

type P = { t: number };

/** Speed of a drop() fall at p, used to choose motion blur. */
const fallSpeed = (p: number) => (p > 0 && p < 0.72 ? (2 * p) / 0.72 / 0.72 : 0);
const blurFor = (v: number) => (v > 2.2 ? 3 : v > 1.4 ? 2 : v > 0.7 ? 1 : 0);
/** Squash-and-stretch right after landing (0 = none). */
const squash = (p: number) => (p > 0.72 && p < 0.9 ? Math.sin(((p - 0.72) / 0.18) * Math.PI) : 0);
/** Ballistic arc: position after time k (0..1) for launch velocity. */
const arc = (x0: number, y0: number, vx: number, vy: number, g: number, k: number) => [x0 + vx * k, y0 + vy * k + 0.5 * g * k * k];

/* 1. Harvesting & sorting */
export function Harvest({ t }: P) {
  const rest = [
    [428, 356, -18, 0.92, 0],
    [566, 354, 24, 0.95, 1],
    [497, 334, 6, 1, 2],
    [392, 334, -42, 0.86, 1],
    [604, 330, 38, 0.88, 0],
    [470, 304, -12, 0.9, 2],
    [540, 300, 16, 0.84, 0],
  ];
  // the basket gives a little on every impact
  let jolt = 0;
  rest.forEach((_, i) => {
    const p = seg(t, i * 0.1, i * 0.1 + 0.34);
    if (p > 0.72 && p < 1) jolt += Math.sin(((p - 0.72) / 0.28) * Math.PI * 2) * Math.exp(-(p - 0.72) * 14) * 4;
  });
  const shake = (k: number) => Math.sin(t * 90 + k) * 2 * (t < 0.75 ? 1 : 0);
  return (
    <g>
      {/* branch overhead */}
      <g transform={`translate(0 ${shake(0)})`}>
        <path d="M-40 34 C150 6 330 40 520 24 S860 6 1040 26" stroke="#4E3418" strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d="M-40 30 C150 2 330 36 520 20" stroke="#8A6A3E" strokeWidth="3" fill="none" opacity="0.5" />
        <path d="M300 30 c10 20 6 40-4 54M700 22c-8 18-4 36 6 50" stroke="#4E3418" strokeWidth="4" fill="none" />
        <Leaf x={110} y={44} s={1.5} r={14} />
        <Leaf x={250} y={40} s={1.1} r={70} />
        <Leaf x={640} y={30} s={1.2} r={118} />
        <Leaf x={790} y={26} s={1.4} r={168} />
        <Leaf x={900} y={34} s={1} r={40} />
      </g>
      {/* two leaves fluttering down */}
      {[0, 1].map((k) => {
        const q = seg(t, 0.15 + k * 0.3, 0.75 + k * 0.25);
        if (q <= 0 || q >= 1) return null;
        const x = (k ? 760 : 250) + Math.sin(q * 9) * 40;
        const y = lerp(40, 520, q);
        return <Leaf key={k} x={x} y={y} s={0.7} r={Math.sin(q * 9) * 50 + 20} />;
      })}

      <Shadow cx={500} cy={560} rx={230} ry={26} o={0.45} />
      <g transform={`translate(0 ${jolt})`}>
        <BasketBack x={500} y={364} w={400} />
        {rest.map(([x, y, r, sc, v], i) => {
          const p = seg(t, i * 0.1, i * 0.1 + 0.34);
          if (p <= 0) return null;
          const yy = lerp(-140, y, drop(p));
          const spin = r - (1 - easeOut(p)) * (90 + hash(i) * 120);
          const sq = squash(p) * 0.08;
          const dx = (1 - drop(p)) * (hash(i + 9) - 0.5) * 60;
          return <Mango key={i} x={x + dx} y={yy} s={sc} r={spin} v={v} sx={1 + sq} sy={1 - sq} blur={blurFor(fallSpeed(p))} />;
        })}
        <BasketFront x={500} y={364} w={400} h={190} />
      </g>
      {/* sorting: a bruised one set aside */}
      <g opacity={seg(t, 0.8, 0.9)}>
        <Shadow cx={838} cy={566} rx={48} ry={7} />
        <g transform={`translate(${lerp(760, 838, easeOut(seg(t, 0.8, 1)))} 0)`}>
          <Mango x={0} y={524} s={0.64} r={lerp(-40, -74, easeOut(seg(t, 0.8, 1)))} v={1} />
        </g>
      </g>
    </g>
  );
}

/* 2. Washing, wiping and hand-cutting */
export function Chop({ t }: P) {
  const N = 7;
  const c = seg(t, 0.18, 0.95) * N;
  const done = Math.floor(c);
  const ph = c - done;
  const remaining = 1 - Math.min(done, N) / N;
  // knife: quick fall, short pause in the cut, slower lift
  const lift = t < 0.18 || t >= 0.95 ? 1 : ph < 0.35 ? 1 - easeOut(ph / 0.35) : ph < 0.5 ? 0 : easeInOut((ph - 0.5) / 0.5);
  const knifeSpeed = ph < 0.35 && t > 0.18 && t < 0.95 ? 3 : 0;
  const rock = (1 - lift) * 3 - lift * 5;
  const mangoRight = 250 + 260 * remaining;
  const wet = 1 - seg(t, 0.02, 0.2);
  return (
    <g>
      <Shadow cx={500} cy={548} rx={370} ry={22} o={0.5} />
      {/* board: thick, worn, rounded */}
      <g filter="url(#rough)">
        <rect x="146" y="474" width="708" height="46" rx="20" fill="url(#g-wood-dark)" />
        <rect x="146" y="440" width="708" height="60" rx="24" fill="url(#g-wood)" />
        <rect x="146" y="440" width="708" height="60" rx="24" fill="url(#p-woodgrain)" />
      </g>
      <path d="M190 452c120-6 360-8 620-2" stroke="#F5CF98" strokeWidth="3" opacity="0.45" fill="none" />
      <path d="M300 470l40-3M520 466l60 2M640 474l30-1" stroke="#5E3B1B" strokeWidth="1" opacity="0.35" />
      {/* juice stains growing as we cut */}
      <ellipse cx={mangoRight + 20} cy={452} rx={30 * (1 - remaining)} ry={4} fill="#C8D27A" opacity="0.25" />

      <defs>
        <clipPath id="chop-clip">
          <rect x="100" y="200" width={Math.max(0, mangoRight - 100)} height="300" />
        </clipPath>
      </defs>
      <Shadow cx={360} cy={452} rx={150 * remaining + 20} ry={9} o={0.4} />
      <g clipPath="url(#chop-clip)">
        <Mango x={380} y={396} s={1.5} r={-92} v={2} />
      </g>
      {remaining < 1 && remaining > 0 && (
        <g>
          <ellipse cx={mangoRight} cy={402} rx={11} ry={44} fill="url(#g-flesh)" />
          <ellipse cx={mangoRight - 2} cy={392} rx={4} ry={22} fill="#fff" opacity="0.35" />
          <ellipse cx={mangoRight + 3} cy={402} rx={2} ry={8} fill="#F0D88A" />
        </g>
      )}
      {/* water beads after washing, running off */}
      <g opacity={wet}>
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 270 + hash(i) * 220, y = 350 + hash(i + 3) * 60 + (1 - wet) * 40 * hash(i + 7);
          const r = 3 + hash(i + 5) * 4;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse rx={r} ry={r * 1.2} fill="#E8F6FF" opacity="0.5" />
              <ellipse cx={-r * 0.3} cy={-r * 0.4} rx={r * 0.35} ry={r * 0.3} fill="#fff" />
              <ellipse cx={r * 0.2} cy={r * 0.5} rx={r * 0.6} ry={r * 0.25} fill="#1B4D2B" opacity="0.25" />
            </g>
          );
        })}
      </g>
      {/* each chop drops a slice that tips over, then breaks into chunks on the pile */}
      {Array.from({ length: N }).map((_, k) => {
        const q = clamp(c - k - 0.35);
        if (q <= 0) return null;
        const sx = 250 + 260 * (1 - (k + 1) / N);
        const tip = easeOut(seg(q, 0, 0.35));
        const toPile = easeOut(seg(q, 0.35, 0.9));
        if (toPile <= 0)
          return (
            <g key={k} transform={`translate(${sx + 18 + tip * 10} 446) rotate(${tip * 70})`}>
              <ellipse cx="0" cy="-40" rx="10" ry="40" fill="url(#g-flesh)" />
              <path d="M-10-40a10 40 0 0 0 20 0" stroke="#3F7A2A" strokeWidth="4" fill="none" />
            </g>
          );
        return [0, 1].map((h) => {
          const i = k * 2 + h;
          const col = i % 5, row = Math.floor(i / 5);
          const tx = 650 + col * 36 - row * 14 + hash(i) * 8;
          const ty = 434 - row * 26 - hash(i + 2) * 4;
          const bounce = Math.sin(toPile * Math.PI) * 26;
          return <Cube key={`${k}-${h}`} x={lerp(sx + 30, tx, toPile)} y={lerp(436, ty, toPile) - bounce} s={1.1 + hash(i + 4) * 0.35} r={hash(i + 1) * 40 - 20 + (1 - toPile) * 90} v={i} />;
        });
      })}
      {/* chef's knife seen edge-on, rocking through the cut */}
      <g transform={`translate(${mangoRight - 4} ${312 - lift * 120}) rotate(${rock})`} filter={knifeSpeed ? "url(#mb2)" : "url(#soft-shadow)"}>
        <path d="M-7 0h15l-1 134c-1 9-12 10-13 0Z" fill="url(#g-steel)" />
        <path d="M6 2l-1 132" stroke="#fff" strokeWidth="1.6" opacity="0.85" />
        <path d="M-6 100l12 0" stroke="#6E7477" strokeWidth="1" opacity="0.5" />
        <rect x="-11" y="-96" width="24" height="98" rx="9" fill="url(#g-wood-dark)" />
        <rect x="-11" y="-96" width="24" height="98" rx="9" fill="url(#p-woodgrain)" opacity="0.6" />
        <rect x="-11" y="-6" width="24" height="10" rx="3" fill="url(#g-steel)" />
        <circle cx="1" cy="-70" r="2.6" fill="#E8C46A" />
        <circle cx="1" cy="-36" r="2.6" fill="#E8C46A" />
      </g>
      {/* cotton cloth used to wipe the mango dry */}
      <g opacity={seg(t, 0, 0.1) * (1 - seg(t, 0.17, 0.26))} transform={`translate(${lerp(-40, 40, seg(t, 0.02, 0.2))} 0)`}>
        <path d="M210 330c30-24 90-26 130-4 6 22-14 46-62 50-40 2-70-14-68-46Z" fill="url(#g-cloth)" filter="url(#small-shadow)" />
        <path d="M230 340c30-6 60-6 90 4M240 356c26-4 50-2 70 6" stroke="#C9B992" strokeWidth="1.5" fill="none" opacity="0.7" />
      </g>
    </g>
  );
}

/* 3. Slow-roasting and grinding spices */
export function Spices({ t }: P) {
  const roast = seg(t, 0, 0.5);
  const grind = seg(t, 0.45, 1);
  const chillies = [
    [220, 380, -70], [262, 372, -104], [318, 382, -78], [372, 374, -112], [300, 388, -60], [244, 392, -96], [350, 390, -88],
  ];
  return (
    <g>
      {/* flame glow under the kadai */}
      <ellipse cx="300" cy="512" rx="120" ry="18" fill="#F5A623" opacity={0.25 * (1 - grind)} filter="url(#haze)" />
      <Shadow cx={300} cy={528} rx={215} ry={22} o={0.5} />
      <path d="M110 380h380c0 92-82 142-190 142S110 472 110 380Z" fill="url(#g-iron)" filter="url(#soft-shadow)" />
      <path d="M130 400c30 60 90 90 170 90" stroke="#8A847C" strokeWidth="3" fill="none" opacity="0.35" />
      <ellipse cx="300" cy="380" rx="190" ry="34" fill="#1E1B19" />
      <ellipse cx="300" cy="376" rx="186" ry="30" fill="none" stroke="#6A645E" strokeWidth="2" opacity="0.6" />
      <path d="M96 374c-30-6-40 20-10 22M504 374c30-6 40 20 10 22" stroke="#2E2A27" strokeWidth="11" fill="none" strokeLinecap="round" />
      <ellipse cx="300" cy="386" rx="160" ry="22" fill="#4A3020" opacity={1 - grind * 0.8} />
      {/* chillies tossed: each hops on its own rhythm and darkens as it roasts */}
      {chillies.map(([x, y, r], i) => {
        const phase = (t * (6 + hash(i) * 3) + hash(i + 3)) % 1;
        const hop = Math.max(0, Math.sin(phase * Math.PI)) * (14 + hash(i + 1) * 16) * (1 - grind);
        return (
          <g key={i}>
            <Chilli x={x} y={y - hop} s={0.52 + hash(i + 2) * 0.1} r={r + Math.sin(phase * Math.PI * 2) * 14} o={1 - grind} />
          </g>
        );
      })}
      <ellipse cx="300" cy="384" rx="150" ry="20" fill="#2b0c06" opacity={roast * 0.3 * (1 - grind)} />
      {/* mustard seeds popping out in little arcs, fenugreek and turmeric */}
      {Array.from({ length: 26 }).map((_, i) => {
        const bx = 180 + hash(i) * 240, by = 376 + hash(i + 1) * 22;
        const pop = (t * (4 + hash(i + 2) * 4) + hash(i + 5)) % 1;
        const popping = roast > 0.3 && i % 3 === 0;
        const [x, y] = popping ? arc(bx, by, (hash(i + 6) - 0.5) * 60, -90, 180, pop) : [bx, by];
        return <use key={i} href={i % 4 ? "#s-mustard" : "#s-fenugreek"} width="9" height="9" x={x} y={Math.min(y, by)} opacity={1 - grind} />;
      })}
      <path d="M200 390c8-4 18-4 24 2-6 6-18 6-24-2Z" fill="#E8A21E" opacity={1 - grind} />
      <path d="M362 394c8-4 16-3 22 2-6 5-16 5-22-2Z" fill="#E8A21E" opacity={1 - grind} />
      <g className="wisps" opacity={roast * (1 - grind * 0.7)}>
        <path className="wisp" d="M250 330c-12-24 12-36 0-60s12-36 0-60" />
        <path className="wisp wisp--2" d="M320 320c-12-24 12-36 0-60s12-36 0-60" />
        <path className="wisp wisp--3" d="M380 334c-12-24 12-36 0-60s12-36 0-60" />
      </g>
      {/* ground spice tumbling into the stone bowl, each grain on its own arc */}
      {grind > 0 &&
        grind < 1 &&
        Array.from({ length: 40 }).map((_, i) => {
          const k = clamp(grind * 1.6 - hash(i) * 0.6);
          if (k <= 0 || k >= 1) return null;
          const [x, y] = arc(340 + hash(i + 1) * 30, 360, 360 + hash(i + 2) * 60, -260 - hash(i + 3) * 80, 640, k);
          return <circle key={i} cx={x} cy={Math.min(y, 396)} r={1.5 + hash(i + 4) * 2.5} fill={hash(i + 5) > 0.5 ? "#B02A16" : "#D9381E"} />;
        })}
      <Shadow cx={720} cy={528} rx={150} ry={18} o={0.5} />
      <g filter="url(#rough)">
        <path d="M580 400h280c-6 80-60 118-140 118S586 480 580 400Z" fill="url(#g-ceramic)" />
        <path d="M580 400h280c-6 80-60 118-140 118S586 480 580 400Z" fill="url(#t-ceramic)" />
      </g>
      <ellipse cx="720" cy="400" rx="140" ry="24" fill="#5E4A30" />
      <g transform={`translate(720 404) scale(1 ${Math.max(0.01, easeOut(grind))})`}>
        <path d="M-118 0c22-66 72-94 118-96 46 2 96 30 118 96Z" fill="url(#t-masala)" />
        <path d="M-118 0c22-66 72-94 118-96 46 2 96 30 118 96Z" fill="url(#g-masala)" opacity="0.45" />
        <path d="M-50-70c20-14 50-16 70-6" stroke="#F2B07A" strokeWidth="6" opacity="0.18" fill="none" strokeLinecap="round" />
      </g>
      {/* a little dust puff where it lands */}
      <ellipse cx="720" cy="380" rx="70" ry="22" fill="#C85A3A" opacity={grind > 0 && grind < 1 ? 0.18 : 0} filter="url(#haze)" />
    </g>
  );
}

/* 4. Spice, cold-pressed oil, then curing in a ceramic barni */
export function Oil({ t }: P) {
  const powder = seg(t, 0, 0.32);
  const seeds = seg(t, 0.14, 0.4);
  const tilt = easeInOut(seg(t, 0.34, 0.48));
  const pour = seg(t, 0.45, 0.8);
  const coat = seg(t, 0.05, 0.7);
  const cure = seg(t, 0.8, 1);
  const pouring = pour > 0 && pour < 1;
  const wob = (k: number) => Math.sin(t * 160 + k) * 4;
  return (
    <g>
      <Shadow cx={360} cy={548} rx={235} ry={24} o={0.5} />
      <path d="M140 400h440c-10 102-100 142-220 142S150 502 140 400Z" fill="url(#g-brass)" filter="url(#soft-shadow)" />
      <path d="M160 420c40 80 120 108 200 108" stroke="#FFF0B8" strokeWidth="4" fill="none" opacity="0.35" />
      <ellipse cx="360" cy="400" rx="220" ry="36" fill="#6E4C16" />
      <ellipse cx="360" cy="397" rx="218" ry="33" fill="none" stroke="#F3D489" strokeWidth="2.5" opacity="0.6" />
      {Array.from({ length: 18 }).map((_, i) => (
        <Cube key={i} x={196 + (i % 9) * 40 + hash(i) * 10} y={392 + Math.floor(i / 9) * 14 - hash(i + 1) * 8} s={1.15 + hash(i + 2) * 0.35} r={hash(i + 3) * 50 - 25} v={i} />
      ))}
      {/* spice coating builds in patches, not a flat tint */}
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse key={i} cx={210 + hash(i + 20) * 300} cy={388 + hash(i + 21) * 18} rx={18 + hash(i + 22) * 26} ry={6 + hash(i + 23) * 6} fill="url(#t-masala)" opacity={clamp(coat * 1.6 - hash(i + 24) * 0.6) * 0.9} />
      ))}
      <ellipse cx="380" cy="394" rx={200 * seg(t, 0.5, 0.85)} ry={24 * seg(t, 0.5, 0.85)} fill="url(#g-oilpool)" opacity="0.75" />
      <ellipse cx="330" cy="388" rx={60 * seg(t, 0.55, 0.85)} ry={5 * seg(t, 0.55, 0.85)} fill="#FFF6D8" opacity="0.6" />
      {pouring &&
        [0, 1, 2].map((k) => {
          const r = (pour * 4 + k / 3) % 1;
          return <ellipse key={k} cx={402} cy={396} rx={8 + r * 80} ry={2.5 + r * 12} fill="none" stroke="#FFE3A3" strokeWidth={2 - r} opacity={(1 - r) * 0.8} />;
        })}
      {/* chilli powder falls as a loose cloud of grains */}
      {powder > 0 && powder < 1 && (
        <g>
          {Array.from({ length: 70 }).map((_, i) => {
            const fall = (powder * 2.2 + hash(i)) % 1;
            const y = fall * 392;
            const spread = (hash(i + 1) - 0.5) * (10 + fall * 70);
            return <circle key={i} cx={300 + spread} cy={y} r={1 + hash(i + 2) * 2} fill={hash(i + 3) > 0.4 ? "#A8231A" : "#D9381E"} opacity={0.85} />;
          })}
          <ellipse cx="300" cy="200" rx="30" ry="200" fill="#B02A16" opacity="0.08" filter="url(#haze)" />
        </g>
      )}
      {seeds > 0 &&
        seeds < 1 &&
        Array.from({ length: 18 }).map((_, i) => {
          const fall = clamp(seeds * 1.8 - hash(i) * 0.8);
          if (fall <= 0) return null;
          const landed = fall >= 1;
          const y = landed ? 388 + hash(i + 2) * 12 : fall * fall * 392;
          return <use key={i} href="#s-mustard" width="9" height="9" x={420 + (hash(i + 1) - 0.5) * (landed ? 120 : 30)} y={y} />;
        })}
      {/* brass vessel tilting, oil stream wobbling, droplets splashing */}
      <g transform={`translate(560 120) rotate(${-38 * tilt})`} filter="url(#soft-shadow)">
        <path d="M-60-60h90c10 0 16 10 14 20l-10 80c-2 14-14 20-28 20h-46c-14 0-24-8-26-20l-8-80c-2-10 4-20 14-20Z" fill="url(#g-brass)" />
        <path d="M-50-40c4 40 10 70 18 92" stroke="#FFF0B8" strokeWidth="5" opacity="0.4" fill="none" strokeLinecap="round" />
        <path d="M-58-58h86" stroke="#FFF0B8" strokeWidth="3" opacity="0.6" />
        <path d="M-70-50c-20 0-34 8-40 18" stroke="url(#g-brass)" strokeWidth="12" fill="none" strokeLinecap="round" />
      </g>
      {pouring && (
        <g>
          <path d={`M455 112 C ${436 + wob(1)} 200 ${408 + wob(2)} 300 402 394`} stroke="url(#g-oil)" strokeWidth={9 + Math.sin(t * 90) * 1.5} fill="none" strokeLinecap="round" />
          <path d={`M452 118 C ${433 + wob(1)} 200 ${405 + wob(2)} 300 400 388`} stroke="#FFF4CF" strokeWidth="1.8" fill="none" opacity="0.85" className="shimmer" />
          {Array.from({ length: 6 }).map((_, i) => {
            const k = (pour * 5 + hash(i)) % 1;
            const [x, y] = arc(402, 392, (hash(i + 1) - 0.5) * 140, -70 - hash(i + 2) * 40, 300, k);
            return <circle key={i} cx={x} cy={Math.min(y, 396)} r={1.6 + hash(i + 3) * 1.6} fill="#F5B940" opacity={1 - k} />;
          })}
        </g>
      )}
      {/* curing in a speckled clay barni, cloth tied over the mouth, days passing */}
      <g opacity={seg(t, 0.72, 0.86)}>
        <Shadow cx={800} cy={552} rx={122} ry={16} o={0.5} />
        <g filter="url(#rough)">
          <path d="M720 300c-30 20-50 70-50 130 0 70 40 116 130 116s130-46 130-116c0-60-20-110-50-130Z" fill="url(#g-ceramic)" />
          <path d="M720 300c-30 20-50 70-50 130 0 70 40 116 130 116s130-46 130-116c0-60-20-110-50-130Z" fill="url(#t-ceramic)" />
          <path d="M720 300h160c6 10 4 24-4 30-6 8-10 22-14 26-4-6-8-20-14-24-6 10-10 18-14 20-6-6-10-14-14-18-8 8-12 14-16 16-6-6-10-14-16-18-8 6-10 12-14 14-8-8-14-22-22-26-8-6-10-20-4-30Z" fill="url(#g-glaze)" />
        </g>
        <path d="M700 384c60 16 140 16 200 0" stroke="#7A4A22" strokeWidth="5" opacity="0.35" fill="none" />
        <g transform={`translate(0 ${lerp(-70, 0, easeOut(cure))})`} opacity={cure > 0 ? 1 : 0}>
          <path d="M700 290c40-26 160-26 200 0l-4 22c-12 10-24 4-34 12-12-8-24 0-36-6-12 8-24 2-36 8-12-6-24 2-36-4-12 6-24 0-34-6Z" fill="url(#g-cloth)" filter="url(#small-shadow)" />
          <path d="M716 296c30-8 140-8 170 0M730 306c20 2 30 0 40-2M820 304c16 2 30 0 42-2" stroke="#C4B48C" strokeWidth="1.5" fill="none" />
        </g>
        <path d="M712 312c44 10 132 10 176 0" stroke="#7A3A22" strokeWidth="3.5" opacity={seg(t, 0.9, 1)} fill="none" />
        <ellipse cx="736" cy="404" rx="12" ry="62" fill="#fff" opacity="0.2" />
      </g>
      <g opacity={cure}>
        <path d="M640 170 A170 120 0 0 1 960 170" stroke="#E8C46A" strokeWidth="1.5" strokeDasharray="4 6" fill="none" />
        <g transform={`translate(${lerp(650, 950, cure)} ${170 - Math.sin(cure * Math.PI) * 112})`}>
          <circle r="34" fill="#FFD27A" opacity="0.25" filter="url(#haze)" />
          <circle r="16" fill="#F5A623" />
        </g>
      </g>
    </g>
  );
}

/* 5. Filling glass jars, sealing, labelling and boxing */
export function Pack({ t }: P) {
  const fill = easeOut(seg(t, 0.02, 0.3));
  const lid = seg(t, 0.3, 0.46);
  const lidDrop = easeOut(Math.min(1, lid * 1.5));
  const lidY = lerp(-160, 0, lidDrop);
  const lidTurn = seg(lid, 0.6, 1) * 42;
  const label = easeOut(seg(t, 0.47, 0.62));
  const lift = Math.sin(seg(t, 0.64, 0.86) * Math.PI) * 10;
  const slide = easeInOut(seg(t, 0.64, 0.86));
  const close = easeOut(seg(t, 0.86, 1));
  const jarX = lerp(220, 600, slide);
  const jarY = lerp(250, 270, slide) - lift;
  const pouring = t > 0.02 && t < 0.3;
  return (
    <g>
      {/* chunky pickle falling in pieces from the ladle above */}
      {pouring && (
        <g>
          <path d={`M${jarX + 60} -20 q40 30 80 0`} stroke="url(#g-brass)" strokeWidth="14" fill="none" strokeLinecap="round" />
          {Array.from({ length: 16 }).map((_, i) => {
            const k = (seg(t, 0.02, 0.3) * 4 + hash(i)) % 1;
            const y = lerp(-10, jarY + 250 - fill * 190, k * k);
            const x = jarX + 100 + (hash(i + 1) - 0.5) * 34;
            const big = hash(i + 2) > 0.5;
            return big ? (
              <g key={i} transform={`translate(${x} ${y}) rotate(${hash(i + 3) * 360 + k * 200})`}>
                <path d="M-8-6l14 2 2 12-14 1Z" fill="#E2B85A" />
                <path d="M-8-6l14 2-1 3-14-2Z" fill="#2F6B33" />
                <path d="M-10-8l18 2 2 16-18 2Z" fill="#B02A16" opacity="0.45" />
              </g>
            ) : (
              <circle key={i} cx={x} cy={y} r={3 + hash(i + 4) * 3} fill="#A8231A" />
            );
          })}
        </g>
      )}
      <Shadow cx={700} cy={562} rx={195} ry={20} o={0.5} />
      <BoxLid x={540} y={262} w={320} open={1 - close} />
      <BoxBack x={540} y={262} w={320} h={292} />
      <g transform={`translate(${jarX} ${jarY})`}>
        <Jar fill={fill} lidY={lidY} lidTurn={lidTurn} label={label} title="Cut Mango Pickle" sub="250 G · SMALL BATCH" />
      </g>
      <BoxFront x={540} y={262} w={320} h={292} />
      {/* twine bow appears once the box is closed */}
      <g opacity={seg(t, 0.94, 1)}>
        <path d="M700 250c-20-20-44-10-30 6 10 8 22 2 30-6 8 8 20 14 30 6 14-16-10-26-30-6Z" fill="none" stroke="#7A5A2A" strokeWidth="3" />
        <path d="M700 250l-14 26M700 250l14 26" stroke="#7A5A2A" strokeWidth="3" />
      </g>
    </g>
  );
}

export const SCENES = [Harvest, Chop, Spices, Oil, Pack];
