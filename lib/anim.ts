// Small easing helpers. Every scene computes its state from a progress value,
// so scrolling back replays the motion in reverse exactly.
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Local 0..1 progress of t inside [start, end]. */
export const seg = (t: number, start: number, end: number) => clamp((t - start) / (end - start));

// cubic-bezier(0.22, 1, 0.36, 1): fast start, long soft settle.
export function easeOut(x: number) {
  return cubicBezier(0.22, 1, 0.36, 1)(clamp(x));
}
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Real gravity fall that lands at 0.72 and settles with one small bounce. */
export function drop(x: number) {
  x = clamp(x);
  if (x < 0.72) return Math.pow(x / 0.72, 2);
  const b = (x - 0.72) / 0.28;
  return 1 - 0.07 * Math.sin(Math.PI * b) * (1 - b * 0.4);
}

function cubicBezier(p1x: number, p1y: number, p2x: number, p2y: number) {
  const cx = 3 * p1x, bx = 3 * (p2x - p1x) - cx, ax = 1 - cx - bx;
  const cy = 3 * p1y, by = 3 * (p2y - p1y) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    let t = x;
    for (let i = 0; i < 6; i++) {
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= (sx(t) - x) / d;
    }
    return sy(clamp(t));
  };
}
