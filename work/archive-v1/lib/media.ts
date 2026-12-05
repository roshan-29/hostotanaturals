// Media configuration. Real footage is dropped into /public/media and described
// in /public/media/manifest.json (written by `npm run frames`). Anything missing
// renders as a clearly marked PLACEHOLDER so the page still works end to end.

export type Clip = {
  id: string;
  label: string; // shown on placeholder frames
  dir: string; // e.g. /media/process/leap-slice
  count: number; // number of frames
  ext: "webp" | "jpg" | "avif";
  pad?: number; // zero padding of file names, default 4 (0001.webp)
};

export type Manifest = {
  process: Clip[];
  jar: Clip[];
};

/** Frames that overlap when two clips meet (short dissolve). */
export const DISSOLVE_FRAMES = 10;

/** Aspect ratio every frame is generated at (and drawn with "contain"). */
export const STAGE_ASPECT = 16 / 9;

export const DEFAULT_MANIFEST: Manifest = {
  process: [
    { id: "leap-slice", label: "Scene 2a · Mangoes leap out and are sliced mid-air", dir: "/media/process/leap-slice", count: 96, ext: "webp" },
    { id: "cubes-land", label: "Scene 2b · Skin-on cubes land in a pile", dir: "/media/process/cubes-land", count: 72, ext: "webp" },
    { id: "spice-pour", label: "Scene 2c · Chilli, salt, mustard seeds and oil poured over", dir: "/media/process/spice-pour", count: 96, ext: "webp" },
  ],
  jar: [
    { id: "jar-fill", label: "Scene 3a · Glass jar fills with red mango pickle", dir: "/media/product/jar-fill", count: 96, ext: "webp" },
    { id: "lid-seal", label: "Scene 3b · Gold lid seals the jar", dir: "/media/product/lid-seal", count: 48, ext: "webp" },
  ],
};

export const INTRO_MEDIA = {
  video: "/media/intro/intro.mp4",
  videoPortrait: "/media/intro/intro-portrait.mp4",
  /** Final frame of the intro, used as poster and for reduced motion. */
  endStill: "/media/intro/end.webp",
  endStillPortrait: "/media/intro/end-portrait.webp",
  /** Crate + mangoes cut out of the final frame (transparent PNG/WebP). The title
   *  sits behind this layer so its lower half is hidden by the fruit. */
  foreground: "/media/intro/foreground.webp",
  foregroundPortrait: "/media/intro/foreground-portrait.webp",
};

export const PRODUCT_MEDIA = {
  mangoSway: "/media/product/mango-sway.mp4",
  mangoStill: "/media/product/mango-still.webp",
};

let manifestPromise: Promise<Manifest> | null = null;
export function loadManifest(): Promise<Manifest> {
  if (!manifestPromise) {
    manifestPromise = fetch("/media/manifest.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : DEFAULT_MANIFEST))
      .then((m: Partial<Manifest>) => ({
        process: m.process?.length ? m.process : DEFAULT_MANIFEST.process,
        jar: m.jar?.length ? m.jar : DEFAULT_MANIFEST.jar,
      }))
      .catch(() => DEFAULT_MANIFEST);
  }
  return manifestPromise;
}
