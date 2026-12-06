"use client";

import { RefObject, useEffect, useRef } from "react";
import { FrameSequence } from "@/lib/frameSequence";
import { Clip, loadManifest, Manifest } from "@/lib/media";
import { onScrollFrame, prefersReducedMotion, sectionProgress, whenIntroDone } from "@/lib/scroll";

/** Wires a canvas to a pinned section: frames load only after the intro, and the
 *  drawn frame is a pure function of the section's scroll progress. */
export function useFrameSequence(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  sectionRef: RefObject<HTMLElement | null>,
  pick: (m: Manifest) => Clip[],
  colors: { bg: string; fg: string },
  onProgress?: (p: number) => void,
  map: (p: number) => number = (p) => p,
) {
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const seq = new FrameSequence(canvas, colors.bg, colors.fg);
    const reduced = prefersReducedMotion();
    let alive = true;

    const update = () => {
      const p = reduced ? 1 : sectionProgress(section);
      seq.setProgress(map(p));
      cb.current?.(p);
    };

    const ro = new ResizeObserver(() => {
      seq.resize();
      update();
    });
    ro.observe(canvas);

    const cancelIntro = whenIntroDone(() => {
      loadManifest().then((m) => {
        if (!alive) return;
        seq.setClips(pick(m));
        seq.load();
        seq.resize();
        update();
      });
    });
    const off = onScrollFrame(update);
    update();

    return () => {
      alive = false;
      cancelIntro();
      off();
      ro.disconnect();
      seq.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
