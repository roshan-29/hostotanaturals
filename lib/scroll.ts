// Tiny scroll bus. Every scroll-driven animation subscribes here and derives
// its state purely from the current scroll position, so scrolling back plays
// everything in reverse exactly.
type Listener = () => void;
const listeners = new Set<Listener>();

export function onScrollFrame(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function emitScrollFrame() {
  listeners.forEach((fn) => fn());
}

/** 0..1 progress of a pinned section: 0 when its top hits the viewport top,
 *  1 when its bottom reaches the viewport bottom. */
export function sectionProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const travel = r.height - window.innerHeight;
  if (travel <= 0) return r.top <= 0 ? 1 : 0;
  return Math.min(1, Math.max(0, -r.top / travel));
}

export const INTRO_DONE = "hostota:intro-done";
let introDone = false;
export function isIntroDone() {
  return introDone;
}
export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  window.dispatchEvent(new Event(INTRO_DONE));
}
export function whenIntroDone(fn: () => void) {
  if (introDone) {
    fn();
    return () => {};
  }
  const h = () => fn();
  window.addEventListener(INTRO_DONE, h, { once: true });
  return () => window.removeEventListener(INTRO_DONE, h);
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
