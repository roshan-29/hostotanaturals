// The five process scenes. Each is a pure function of t (0..1): the same t
// always draws the same frame, so scrolling back plays it in reverse.
import { BasketBack, BasketFront, BoxBack, BoxFront, BoxLid, Chilli, Cube, Jar, Leaf, Mango, Shadow } from "./parts";
import { clamp, drop, easeInOut, easeOut, lerp, seg } from "@/lib/anim";

type P = { t: number };

/* 1. Harvesting & sorting: green mangoes drop into a woven bamboo basket. */
export function Harvest({ t }: P) {
  const rest = [
    [430, 352, -18],
    [560, 350, 22],
    [495, 330, 4],
    [395, 330, -40],
    [605, 328, 36],
    [500, 298, -10],
  ];
  return (
    <g>
      <Leaf x={120} y={40} s={1.6} r={10} />
      <Leaf x={760} y={30} s={1.4} r={170} />
      <path d="M0 30 C200 10 500 40 1000 18" stroke="#5E3B1B" strokeWidth="10" fill="none" strokeLinecap="round" />
      <Leaf x={330} y={34} s={1} r={60} />
      <Leaf x={640} y={30} s={1.1} r={120} />
      <Shadow cx={500} cy={560} rx={220} ry={26} o={0.38} />
      <BasketBack x={500} y={360} w={400} />
      {rest.map(([x, y, r], i) => {
        const p = seg(t, i * 0.11, i * 0.11 + 0.36);
        const yy = lerp(-120, y, drop(p));
        const spin = lerp(r - 60, r, easeOut(p));
        return p > 0 ? <Mango key={i} x={x + (1 - p) * (i % 2 ? 20 : -20)} y={yy} s={0.9} r={spin} /> : null;
      })}
      <BasketFront x={500} y={360} w={400} h={190} />
      {/* sorted: one small mango set aside */}
      <g opacity={seg(t, 0.82, 0.95)}>
        <Shadow cx={830} cy={562} rx={50} ry={7} />
        <Mango x={830} y={520} s={0.65} r={lerp(-80, -70, seg(t, 0.82, 1))} />
      </g>
    </g>
  );
}

/* 2. Washing, wiping and hand-cutting into neat chunks. */
export function Chop({ t }: P) {
  const N = 7;
  const c = seg(t, 0.18, 0.95) * N; // chops done
  const done = Math.floor(c);
  const phase = c - done;
  const remaining = 1 - Math.min(done, N) / N;
  const knifeLift = t < 0.18 || t >= 0.95 ? 110 : Math.abs(Math.cos(Math.PI * phase)) * 110;
  const mangoRight = 250 + 260 * remaining;
  const wet = 1 - seg(t, 0.02, 0.2);
  return (
    <g>
      <Shadow cx={500} cy={540} rx={360} ry={22} o={0.35} />
      {/* board */}
      <rect x="150" y="470" width="700" height="44" rx="18" fill="url(#g-wood-dark)" />
      <rect x="150" y="440" width="700" height="56" rx="22" fill="url(#g-wood)" />
      <rect x="150" y="440" width="700" height="56" rx="22" fill="url(#p-woodgrain)" />
      <rect x="170" y="444" width="660" height="4" rx="2" fill="#F2C58A" opacity="0.6" />
      {/* whole mango lying on the board, trimmed from the right as it is cut */}
      <defs>
        <clipPath id="chop-clip">
          <rect x="120" y="200" width={Math.max(0, mangoRight - 120)} height="300" />
        </clipPath>
      </defs>
      <g clipPath="url(#chop-clip)">
        <Mango x={380} y={392} s={1.5} r={-92} />
      </g>
      {remaining < 1 && remaining > 0 && <ellipse cx={mangoRight} cy={400} rx={10} ry={44} fill="url(#g-flesh)" />}
      {/* water droplets after washing */}
      <g opacity={wet}>
        {[[300, 360], [360, 342], [430, 352], [470, 380], [330, 400]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y + (1 - wet) * 30})`}>
            <path d="M0-7c4 5 5 8 5 10a5 5 0 0 1-10 0c0-2 1-5 5-10Z" fill="#DFF3FF" opacity="0.85" />
            <circle cx="-1.5" cy="2" r="1.4" fill="#fff" />
          </g>
        ))}
      </g>
      {/* neat pile of chunks */}
      {Array.from({ length: N * 2 }).map((_, i) => {
        const k = Math.floor(i / 2);
        const p = clamp(c - k - 0.4);
        if (p <= 0) return null;
        const col = i % 5, row = Math.floor(i / 5);
        const tx = 640 + col * 38 - row * 12;
        const ty = 432 - row * 30;
        return <Cube key={i} x={lerp(mangoRight + 10, tx, easeOut(p))} y={lerp(420, ty, easeOut(p))} s={1.25} r={(i * 37) % 20 - 10} />;
      })}
      {/* knife */}
      <g transform={`translate(${mangoRight - 6} ${300 - knifeLift}) rotate(-4)`} filter="url(#soft-shadow)">
        <path d="M-6 0h14l-2 140c-2 10-10 10-12 0Z" fill="url(#g-steel)" />
        <path d="M6 0l-1 140" stroke="#fff" strokeWidth="1.5" opacity="0.7" />
        <rect x="-10" y="-90" width="22" height="92" rx="8" fill="url(#g-wood-dark)" />
        <circle cx="1" cy="-66" r="2.5" fill="#E8C46A" />
        <circle cx="1" cy="-30" r="2.5" fill="#E8C46A" />
      </g>
      {/* cloth used for wiping */}
      <g opacity={seg(t, 0, 0.12) * (1 - seg(t, 0.2, 0.3))}>
        <path d="M200 300c40-20 90-14 120 6-10 30-70 40-120 20Z" fill="url(#g-cloth)" filter="url(#small-shadow)" />
      </g>
    </g>
  );
}

/* 3. Slow-roasting Byadagi chillies, mustard, fenugreek, turmeric; grinding to masala. */
export function Spices({ t }: P) {
  const roast = seg(t, 0, 0.5);
  const grind = seg(t, 0.45, 1);
  const toss = Math.sin(t * Math.PI * 10) * 6 * (1 - grind);
  return (
    <g>
      {/* kadai */}
      <Shadow cx={300} cy={520} rx={210} ry={22} o={0.4} />
      <path d="M110 380h380c0 90-80 140-190 140S110 470 110 380Z" fill="url(#g-iron)" filter="url(#soft-shadow)" />
      <ellipse cx="300" cy="380" rx="190" ry="34" fill="#2A2724" />
      <path d="M96 372c-30-6-40 20-10 22M504 372c30-6 40 20 10 22" stroke="#3A3632" strokeWidth="10" fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${toss})`}>
        <ellipse cx="300" cy="384" rx="160" ry="22" fill="#4A3020" opacity={1 - grind * 0.8} />
        {[[220, 376, -70], [270, 370, -100], [330, 378, -80], [380, 372, -110], [300, 384, -60], [250, 390, -95]].map(([x, y, r], i) => (
          <Chilli key={i} x={x} y={y} s={0.55} r={r} o={1 - grind} />
        ))}
        <rect x="140" y="350" width="320" height="60" fill="#2b0c06" opacity={roast * 0.35 * (1 - grind)} />
        {Array.from({ length: 22 }).map((_, i) => (
          <use key={i} href={i % 3 ? "#s-mustard" : "#s-fenugreek"} width="9" height="9" x={190 + ((i * 47) % 220)} y={372 + ((i * 13) % 22)} opacity={1 - grind} />
        ))}
        <path d="M200 388c8-4 18-4 24 2-6 6-18 6-24-2Z" fill="#E8A21E" opacity={1 - grind} />
        <path d="M360 392c8-4 16-3 22 2-6 5-16 5-22-2Z" fill="#E8A21E" opacity={1 - grind} />
      </g>
      {/* roasting aroma */}
      <g className="wisps" opacity={roast * (1 - grind * 0.7)}>
        <path className="wisp" d="M250 330c-12-24 12-36 0-60s12-36 0-60" />
        <path className="wisp wisp--2" d="M320 320c-12-24 12-36 0-60s12-36 0-60" />
        <path className="wisp wisp--3" d="M380 334c-12-24 12-36 0-60s12-36 0-60" />
      </g>
      {/* spice flying to the grinding bowl */}
      {grind > 0 && grind < 1 &&
        Array.from({ length: 18 }).map((_, i) => {
          const q = clamp(grind * 1.4 - i * 0.03);
          if (q <= 0 || q >= 1) return null;
          const x = lerp(320, 700, q);
          const y = lerp(360, 380, q) - Math.sin(q * Math.PI) * 170;
          return <circle key={i} cx={x + (i % 4) * 6} cy={y + (i % 3) * 6} r={3 + (i % 3)} fill={i % 2 ? "#B02A16" : "#D9381E"} />;
        })}
      {/* stone bowl + masala mound */}
      <Shadow cx={720} cy={520} rx={150} ry={18} o={0.38} />
      <path d="M580 400h280c-6 80-60 116-140 116S586 480 580 400Z" fill="url(#g-ceramic)" filter="url(#soft-shadow)" />
      <ellipse cx="720" cy="400" rx="140" ry="24" fill="#6E5638" />
      <g transform={`translate(720 404) scale(1 ${Math.max(0.01, easeOut(grind))})`}>
        <path d="M-118 0c20-70 70-96 118-96S98-70 118 0Z" fill="url(#g-masala)" />
        <path d="M-118 0c20-70 70-96 118-96S98-70 118 0Z" fill="url(#p-grain)" />
        <ellipse cx="-30" cy="-64" rx="30" ry="10" fill="#fff" opacity="0.12" />
      </g>
      <g className="float" opacity={grind}>
        <circle cx="660" cy="300" r="2.5" fill="#D9381E" />
        <circle cx="760" cy="280" r="2" fill="#B02A16" />
        <circle cx="700" cy="250" r="1.8" fill="#F5A623" />
      </g>
    </g>
  );
}

/* 4. Pouring spice and cold-pressed oil, then curing in a ceramic barni. */
export function Oil({ t }: P) {
  const powder = seg(t, 0, 0.3);
  const seeds = seg(t, 0.15, 0.4);
  const tilt = easeInOut(seg(t, 0.35, 0.48));
  const pour = seg(t, 0.45, 0.78);
  const coat = seg(t, 0.05, 0.7);
  const cure = seg(t, 0.78, 1);
  const pouring = pour > 0 && pour < 1;
  return (
    <g>
      {/* bowl of cubes */}
      <Shadow cx={360} cy={540} rx={230} ry={24} o={0.38} />
      <path d="M140 400h440c-10 100-100 140-220 140S150 500 140 400Z" fill="url(#g-brass)" filter="url(#soft-shadow)" />
      <ellipse cx="360" cy="400" rx="220" ry="36" fill="#7A5418" />
      {Array.from({ length: 14 }).map((_, i) => (
        <Cube key={i} x={220 + (i % 7) * 42} y={392 + Math.floor(i / 7) * 14 - (i % 2) * 6} s={1.3} r={(i * 29) % 30 - 15} />
      ))}
      <ellipse cx="360" cy="396" rx="200" ry="26" fill="url(#g-masala)" opacity={coat * 0.75} />
      <ellipse cx="360" cy="396" rx="200" ry="26" fill="url(#p-grain)" opacity={coat} />
      <ellipse cx="360" cy="394" rx={200 * seg(t, 0.5, 0.8)} ry={24 * seg(t, 0.5, 0.8)} fill="url(#g-oilpool)" opacity="0.85" />
      {/* ripples where oil lands */}
      {pouring &&
        [0, 1, 2].map((k) => {
          const r = ((pour * 3 + k / 3) % 1);
          return <ellipse key={k} cx={400} cy={398} rx={10 + r * 90} ry={3 + r * 14} fill="none" stroke="#FFE3A3" strokeWidth="2" opacity={(1 - r) * 0.8} />;
        })}
      {/* chilli powder stream */}
      {powder > 0 && powder < 1 && (
        <g>
          <path d="M290 0 Q300 200 310 390" stroke="url(#g-masala)" strokeWidth={14 * (1 - Math.abs(powder - 0.5))} fill="none" opacity="0.85" />
          {Array.from({ length: 16 }).map((_, i) => (
            <circle key={i} cx={296 + ((i * 7) % 18)} cy={((powder * 900 + i * 60) % 390)} r="2" fill="#8B1A10" />
          ))}
        </g>
      )}
      {/* mustard seeds */}
      {seeds > 0 && seeds < 1 &&
        Array.from({ length: 14 }).map((_, i) => (
          <use key={i} href="#s-mustard" width="10" height="10" x={410 + ((i * 11) % 40)} y={((seeds * 800 + i * 50) % 390)} />
        ))}
      {/* brass vessel tilting and the oil stream */}
      <g transform={`translate(560 120) rotate(${-38 * tilt} 0 0)`} filter="url(#soft-shadow)">
        <path d="M-60-60h90c10 0 16 10 14 20l-10 80c-2 14-14 20-28 20h-46c-14 0-24-8-26-20l-8-80c-2-10 4-20 14-20Z" fill="url(#g-brass)" />
        <path d="M-58-58h86" stroke="#FFF0B8" strokeWidth="3" opacity="0.6" />
        <path d="M-70-50c-20 0-34 8-40 18" stroke="url(#g-brass)" strokeWidth="12" fill="none" strokeLinecap="round" />
      </g>
      {pouring && (
        <g>
          <path d={`M455 ${110 + 0} C 430 200 405 300 400 396`} stroke="url(#g-oil)" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M452 116 C 428 200 404 300 399 390" stroke="#FFF4CF" strokeWidth="2" fill="none" opacity="0.8" className="shimmer" />
        </g>
      )}
      {/* curing: ceramic barni with cloth tied over the mouth, sun arcs over the days */}
      <g opacity={seg(t, 0.7, 0.85)}>
        <Shadow cx={800} cy={548} rx={120} ry={16} o={0.38} />
        <path d="M720 300c-30 20-50 70-50 130 0 70 40 114 130 114s130-44 130-114c0-60-20-110-50-130Z" fill="url(#g-ceramic)" filter="url(#soft-shadow)" />
        <path d="M720 300h160c6 10 4 24-4 30H724c-8-6-10-20-4-30Z" fill="url(#g-glaze)" />
        <path d="M700 380c60 16 140 16 200 0" stroke="#7A4A22" strokeWidth="5" opacity="0.4" fill="none" />
        <path d="M708 280c40-18 144-18 184 0v14c-40 14-144 14-184 0Z" fill="url(#g-cloth)" transform={`translate(0 ${lerp(-60, 0, easeOut(cure))})`} opacity={cure > 0 ? 1 : 0} />
        <path d="M716 306c44 8 124 8 168 0" stroke="#C83E2B" strokeWidth="4" opacity={seg(t, 0.9, 1)} fill="none" />
        <ellipse cx="740" cy="400" rx="14" ry="60" fill="#fff" opacity="0.25" />
      </g>
      <g opacity={cure}>
        <path d="M640 170 A170 120 0 0 1 960 170" stroke="#E8C46A" strokeWidth="1.5" strokeDasharray="4 6" fill="none" />
        <g transform={`translate(${lerp(650, 950, cure)} ${170 - Math.sin(cure * Math.PI) * 112})`}>
          <circle r="18" fill="#F5A623" />
          <circle r="26" fill="#F5A623" opacity="0.25" />
        </g>
      </g>
    </g>
  );
}

/* 5. Filling glass jars, sealing, labelling and boxing. */
export function Pack({ t }: P) {
  const fill = easeOut(seg(t, 0.02, 0.3));
  const lid = seg(t, 0.3, 0.46);
  const lidY = lerp(-150, 0, easeOut(Math.min(1, lid * 1.4)));
  const lidTurn = seg(lid, 0.6, 1) * 40;
  const label = easeOut(seg(t, 0.47, 0.62));
  const slide = easeInOut(seg(t, 0.64, 0.86));
  const close = easeOut(seg(t, 0.86, 1));
  const jarX = lerp(220, 600, slide);
  const jarY = lerp(250, 270, slide);
  const pouring = t > 0.02 && t < 0.3;
  return (
    <g>
      {/* pickle ribbon pouring in */}
      {pouring && <path d={`M${jarX + 100} -10 C ${jarX + 104} 100 ${jarX + 96} 200 ${jarX + 100} ${jarY + 260 - fill * 190}`} stroke="url(#g-pickle)" strokeWidth="18" fill="none" strokeLinecap="round" />}
      {/* gift box */}
      <Shadow cx={700} cy={556} rx={190} ry={20} o={0.38} />
      <BoxLid x={540} y={262} w={320} open={1 - close} />
      <BoxBack x={540} y={262} w={320} h={292} />
      <g transform={`translate(${jarX} ${jarY}) scale(1)`}>
        <Jar fill={fill} lidY={lidY} lidTurn={lidTurn} label={label} title="Cut Mango Pickle" sub="250 G · SMALL BATCH" />
      </g>
      <BoxFront x={540} y={262} w={320} h={292} />
      {close > 0.98 && (
        <g className="float">
          <circle cx="560" cy="220" r="3" fill="#F5A623" />
          <circle cx="840" cy="210" r="2.5" fill="#C83E2B" />
        </g>
      )}
    </g>
  );
}

export const SCENES = [Harvest, Chop, Spices, Oil, Pack];
