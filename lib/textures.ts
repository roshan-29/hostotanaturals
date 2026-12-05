// Procedural, photo-like textures painted on a <canvas> in the browser and used
// as SVG pattern images. Seeded, so every visit looks the same.

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tileable value noise with octaves (fbm). */
function makeNoise(seed: number, period: number) {
  const r = rng(seed);
  const g = new Float32Array(period * period).map(() => r());
  const at = (x: number, y: number) => g[(((y % period) + period) % period) * period + (((x % period) + period) % period)];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const noise = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = smooth(x - xi), yf = smooth(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (x: number, y: number, oct = 4) => {
    let v = 0, amp = 0.5, f = 1, norm = 0;
    for (let i = 0; i < oct; i++) {
      v += noise(x * f, y * f) * amp;
      norm += amp;
      amp *= 0.5;
      f *= 2;
    }
    return v / norm;
  };
}

function paint(w: number, h: number, fn: (x: number, y: number) => [number, number, number, number]) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [r, g, b, a] = fn(x, y);
      const i = (y * w + x) * 4;
      img.data[i] = r;
      img.data[i + 1] = g;
      img.data[i + 2] = b;
      img.data[i + 3] = a;
    }
  ctx.putImageData(img, 0, 0);
  return { c, ctx };
}

export type Textures = Record<"grain" | "skin" | "wood" | "kraft" | "plaster" | "table" | "masala" | "ceramic", string>;

export function makeTextures(): Textures {
  const n1 = makeNoise(11, 64);
  const n2 = makeNoise(23, 32);
  const n3 = makeNoise(37, 16);
  const r = rng(99);

  // Film grain: fine luminance noise, transparent around mid-grey.
  const grain = paint(160, 160, () => {
    const v = r();
    return [v * 255, v * 255, v * 255, 46];
  }).c.toDataURL();

  // Mango skin: soft mottling, pale lenticel dots and a few sap blemishes.
  const skin = paint(128, 128, (x, y) => {
    const m = n2((x / 128) * 8, (y / 128) * 8, 4);
    const dark = m < 0.45 ? (0.45 - m) * 260 : 0;
    const light = m > 0.6 ? (m - 0.6) * 200 : 0;
    return light > 0 ? [230, 240, 160, light] : [20, 50, 20, dark];
  });
  {
    const ctx = skin.ctx;
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = `rgba(240,245,190,${0.25 + r() * 0.35})`;
      ctx.beginPath();
      ctx.ellipse(r() * 128, r() * 128, 0.5 + r() * 0.9, 0.4 + r() * 0.7, r() * 3, 0, 6.3);
      ctx.fill();
    }
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = `rgba(70,45,15,${0.15 + r() * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(r() * 128, r() * 128, 1.5 + r() * 3, 1 + r() * 2, r() * 3, 0, 6.3);
      ctx.fill();
    }
  }

  // Wood: long stretched grain with darker streaks and pores.
  const wood = paint(256, 64, (x, y) => {
    const warp = n1((x / 256) * 2, (y / 64) * 2, 3) * 6;
    const g = n2((x / 256) * 2, (y / 64) * 14 + warp, 4);
    const rings = Math.sin((y / 64) * 40 + warp * 3) * 0.5 + 0.5;
    const v = g * 0.7 + rings * 0.3;
    const pore = r() < 0.02 ? 30 : 0;
    return [178 - v * 70 - pore, 120 - v * 60 - pore, 66 - v * 40 - pore, 255];
  }).c.toDataURL();

  // Kraft paper: warm base, fibres and flecks.
  const kp = paint(160, 160, (x, y) => {
    const v = n2((x / 160) * 6, (y / 160) * 6, 5);
    return [196 - v * 40, 160 - v * 36, 116 - v * 30, 255];
  });
  {
    const ctx = kp.ctx;
    for (let i = 0; i < 260; i++) {
      const x = r() * 160, y = r() * 160, a = r() * 3.14, l = 2 + r() * 7;
      ctx.strokeStyle = r() < 0.5 ? `rgba(110,78,48,${0.15 + r() * 0.25})` : `rgba(240,220,180,${0.15 + r() * 0.3})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      ctx.stroke();
    }
  }
  const kraft = kp.c.toDataURL();

  // Lime-plaster wall: very soft cloudy variation.
  const plaster = paint(256, 256, (x, y) => {
    const v = n1((x / 256) * 4, (y / 256) * 4, 5);
    const s = n3((x / 256) * 16, (y / 256) * 16, 2) * 0.15;
    const k = v * 0.85 + s;
    return [236 + k * 16, 230 + k * 14, 214 + k * 12, 255];
  }).c.toDataURL();

  // Table top: old teak planks seen from the front.
  const table = paint(512, 128, (x, y) => {
    // long boards running left to right, three across the depth
    const board = Math.floor(y / 43);
    const warp = n1((x / 512) * 2 + board * 3, (y / 128) * 3, 3) * 6;
    const g = n2((x / 512) * 2, (y / 128) * 14 + warp + board * 5, 4);
    const fleck = n3((x / 512) * 40, (y / 128) * 20, 2) * 10;
    const seam = y % 43 < 1.5 ? 45 : y % 43 < 3 ? -10 : 0;
    const tone = [0, 10, 4][board % 3];
    return [148 - g * 58 - seam - tone - fleck, 96 - g * 44 - seam - tone - fleck * 0.8, 54 - g * 28 - seam - fleck * 0.5, 255];
  }).c.toDataURL();

  // Ground masala: coarse grains of many reds.
  const ms = paint(96, 96, (x, y) => {
    const v = n3((x / 96) * 12, (y / 96) * 12, 2);
    const k = r();
    return [150 + v * 80 + k * 20, 30 + v * 30 + k * 18, 16 + v * 14, 255];
  });
  {
    const ctx = ms.ctx;
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = r() < 0.6 ? `rgba(60,10,4,${0.4 + r() * 0.4})` : `rgba(245,190,120,${0.3 + r() * 0.4})`;
      ctx.fillRect(r() * 96, r() * 96, 1 + r() * 1.5, 1 + r() * 1.5);
    }
  }
  const masala = ms.c.toDataURL();

  // Unglazed ceramic: speckled clay.
  const cer = paint(128, 128, (x, y) => {
    const v = n2((x / 128) * 5, (y / 128) * 5, 4);
    const sp = r() < 0.015 ? 60 : 0;
    return [214 - v * 40 - sp, 194 - v * 40 - sp, 158 - v * 36 - sp, 255];
  }).c.toDataURL();

  return { grain, skin: skin.c.toDataURL(), wood, kraft, plaster, table, masala, ceramic: cer };
}
