// Draws a timeline of image-frame clips on a canvas. Clips are joined with a
// short dissolve (overlapping frames cross-fade). The drawn frame is a pure
// function of `progress` (0..1), so scrubbing backwards reverses it exactly.

import { Clip, DISSOLVE_FRAMES, STAGE_ASPECT } from "./media";

type ClipState = {
  clip: Clip;
  offset: number; // timeline position of this clip's first frame
  frames: (HTMLImageElement | null)[];
  placeholder: boolean; // true when the real frames are not there yet
};

export class FrameSequence {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private clips: ClipState[] = [];
  private total = 1;
  private progress = 0;
  private bg: string;
  private fg: string;
  private destroyed = false;

  constructor(canvas: HTMLCanvasElement, bg: string, fg: string) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.bg = bg;
    this.fg = fg;
  }

  setClips(clips: Clip[]) {
    let offset = 0;
    this.clips = clips.map((clip, i) => {
      const s: ClipState = { clip, offset, frames: new Array(clip.count).fill(null), placeholder: true };
      offset += clip.count - (i < clips.length - 1 ? DISSOLVE_FRAMES : 0);
      return s;
    });
    this.total = Math.max(1, offset);
    this.draw();
  }

  /** Preload frames. First frame of each clip decides if it is real or a placeholder. */
  load() {
    this.clips.forEach((s) => {
      const first = this.makeImage(s, 0);
      first.onload = () => {
        if (this.destroyed) return;
        s.placeholder = false;
        s.frames[0] = first;
        this.draw();
        // Load the rest in a spread-out order so scrubbing is usable early.
        const order = spreadOrder(s.clip.count).filter((i) => i !== 0);
        let next = 0;
        const pump = () => {
          if (this.destroyed || next >= order.length) return;
          const idx = order[next++];
          const img = this.makeImage(s, idx);
          img.onload = () => {
            s.frames[idx] = img;
            this.draw();
            pump();
          };
          img.onerror = pump;
        };
        for (let k = 0; k < 6; k++) pump();
      };
      first.onerror = () => {
        s.placeholder = true;
        this.draw();
      };
    });
  }

  private makeImage(s: ClipState, idx: number) {
    const img = new Image();
    img.decoding = "async";
    const pad = s.clip.pad ?? 4;
    img.src = `${s.clip.dir}/${String(idx + 1).padStart(pad, "0")}.${s.clip.ext}`;
    return img;
  }

  setProgress(p: number) {
    const clamped = Math.min(1, Math.max(0, p));
    if (clamped === this.progress) return;
    this.progress = clamped;
    this.draw();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = this.canvas.getBoundingClientRect();
    const w = Math.round(r.width * dpr);
    const h = Math.round(r.height * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.draw();
  }

  destroy() {
    this.destroyed = true;
  }

  draw() {
    const { ctx, canvas } = this;
    if (!canvas.width || !canvas.height) return;
    ctx.globalAlpha = 1;
    ctx.fillStyle = this.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!this.clips.length) return;

    const pos = this.progress * (this.total - 1);
    const active = this.clips.filter((s) => pos >= s.offset - 0.0001 && pos <= s.offset + s.clip.count - 1 + 0.0001);
    active.forEach((s, i) => {
      let alpha = 1;
      if (i > 0) alpha = Math.min(1, Math.max(0, (pos - s.offset) / DISSOLVE_FRAMES));
      const local = Math.round(pos - s.offset);
      ctx.globalAlpha = alpha;
      if (s.placeholder) this.drawPlaceholder(s, local);
      else this.drawFrame(s, local);
    });
    ctx.globalAlpha = 1;
  }

  /** Draw nearest loaded frame, fitted with "contain" (backdrop matches page colour). */
  private drawFrame(s: ClipState, idx: number) {
    let img: HTMLImageElement | null = null;
    for (let d = 0; d < s.clip.count && !img; d++) {
      img = s.frames[idx - d] ?? s.frames[idx + d] ?? null;
    }
    if (!img) return;
    const { width: cw, height: ch } = this.canvas;
    // "contain", but on tall screens zoom in (up to cover) so the product stays
    // large; the backdrop is graded to the page colour so cropped edges never show.
    const contain = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
    const cover = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const scale = Math.min(cover, contain * this.maxZoom());
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    this.ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  }

  private maxZoom() {
    const { width, height } = this.canvas;
    return height > width ? 1.7 : 1;
  }

  /** Clearly marked stand-in until the real footage is generated. */
  private drawPlaceholder(s: ClipState, idx: number) {
    const { ctx, canvas } = this;
    const cw = canvas.width;
    const ch = canvas.height;
    let w = cw;
    let h = cw / STAGE_ASPECT;
    if (h > ch) {
      h = ch;
      w = ch * STAGE_ASPECT;
    }
    const x = (cw - w) / 2;
    const y = (ch - h) / 2;
    const u = Math.max(1, w / 900);
    ctx.save();
    ctx.fillStyle = this.bg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = this.fg;
    ctx.globalAlpha *= 0.55;
    ctx.lineWidth = 2 * u;
    ctx.setLineDash([10 * u, 8 * u]);
    ctx.strokeRect(x + 12 * u, y + 12 * u, w - 24 * u, h - 24 * u);
    ctx.setLineDash([]);
    ctx.fillStyle = this.fg;
    ctx.textAlign = "center";
    ctx.font = `700 ${13 * u}px Manrope, sans-serif`;
    ctx.fillText("PLACEHOLDER · FOOTAGE PENDING", x + w / 2, y + h / 2 - 34 * u);
    ctx.font = `500 ${20 * u}px Manrope, sans-serif`;
    ctx.fillText(s.clip.label, x + w / 2, y + h / 2, w - 60 * u);
    ctx.font = `500 ${13 * u}px Manrope, sans-serif`;
    ctx.fillText(`frame ${idx + 1} / ${s.clip.count}  ·  ${s.clip.dir}/`, x + w / 2, y + h / 2 + 30 * u, w - 60 * u);
    const bw = w * 0.4;
    ctx.fillRect(x + (w - bw) / 2, y + h / 2 + 52 * u, bw * ((idx + 1) / s.clip.count), 3 * u);
    ctx.restore();
  }
}

/** 0, last, middle, quarters... so a coarse version of the clip is ready fast. */
function spreadOrder(n: number) {
  const out: number[] = [];
  const seen = new Set<number>();
  for (let step = 1 << Math.ceil(Math.log2(Math.max(2, n))); step >= 1; step >>= 1) {
    for (let i = 0; i < n; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        out.push(i);
      }
    }
  }
  if (!seen.has(n - 1)) out.splice(1, 0, n - 1);
  return out;
}
