"use client";

import { useEffect, useRef, useState } from "react";
import { INTRO_MEDIA } from "@/lib/media";
import { markIntroDone, prefersReducedMotion } from "@/lib/scroll";

type Mode = "video" | "still" | "placeholder";

/** Seconds of the intro video taken by the camera pull-back. During this time
 *  the stage is scaled up to cover the whole screen, easing back to its
 *  resting size so the extreme close-up opens truly full screen. */
const PULLBACK_SECONDS = 2.2;
const PLACEHOLDER_SECONDS = 2.4;

export default function Intro() {
  const [mode, setMode] = useState<Mode>("video");
  const [portrait, setPortrait] = useState(false);
  const [titleUp, setTitleUp] = useState(false);
  const [locked, setLocked] = useState(true);
  const [fgSrc, setFgSrc] = useState<string | null>(null);
  // Media is attached only after hydration so load/error events are never missed.
  const [mounted, setMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const finished = useRef(false);

  // Pick orientation-specific media once on load.
  useEffect(() => {
    setPortrait(window.matchMedia("(orientation: portrait)").matches);
    setMounted(true);
    if (prefersReducedMotion()) {
      setMode("still");
      setTitleUp(true);
      setLocked(false);
      markIntroDone();
    }
  }, []);

  // Lock scrolling until the title is up.
  useEffect(() => {
    if (!locked) {
      document.documentElement.classList.remove("is-locked");
      window.__lenis?.start();
      return;
    }
    window.scrollTo(0, 0);
    document.documentElement.classList.add("is-locked");
    let raf = 0;
    const stopLenis = () => {
      if (window.__lenis) window.__lenis.stop();
      else raf = requestAnimationFrame(stopLenis);
    };
    stopLenis();
    const block = (e: Event) => {
      if (e instanceof KeyboardEvent && !["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "End", "Home"].includes(e.key)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    const opts = { capture: true, passive: false } as AddEventListenerOptions;
    window.addEventListener("wheel", block, opts);
    window.addEventListener("touchmove", block, opts);
    window.addEventListener("keydown", block, opts);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", block, opts);
      window.removeEventListener("touchmove", block, opts);
      window.removeEventListener("keydown", block, opts);
    };
  }, [locked]);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    setTitleUp(true);
  };

  // Full-screen opening: scale the stage to cover, eased back as the camera pulls out.
  useEffect(() => {
    if (mode === "still" || !mounted) return;
    const stage = stageRef.current;
    if (!stage) return;
    let raf = 0;
    const start = performance.now();
    const tick = () => {
      const v = videoRef.current;
      const t = mode === "video" && v ? v.currentTime : (performance.now() - start) / 1000;
      const k = Math.min(1, t / PULLBACK_SECONDS);
      const ease = 1 - Math.pow(1 - k, 3);
      const r = stage.parentElement!.getBoundingClientRect();
      const s = stage.getBoundingClientRect();
      const baseW = s.width / currentScale(stage);
      const baseH = s.height / currentScale(stage);
      const cover = Math.max(window.innerWidth / baseW, window.innerHeight / baseH) * 1.02;
      const dy = window.innerHeight / 2 - (r.top + r.height / 2);
      const scale = cover + (1 - cover) * ease;
      stage.style.transform = `translateY(${dy * (1 - ease)}px) scale(${scale})`;
      if (k < 1) raf = requestAnimationFrame(tick);
      else stage.style.transform = "";
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, mounted]);

  // Placeholder timeline when footage is not there yet.
  useEffect(() => {
    if (mode !== "placeholder") return;
    const t = setTimeout(finish, PLACEHOLDER_SECONDS * 1000);
    return () => clearTimeout(t);
  }, [mode]);

  const onVideoError = () => setMode("placeholder");

  // Foreground cut-out: only shown once it has actually loaded.
  useEffect(() => {
    if (!mounted) return;
    const img = new Image();
    img.onload = () => setFgSrc(img.src);
    img.src = portrait ? INTRO_MEDIA.foregroundPortrait : INTRO_MEDIA.foreground;
    img.onerror = () => {
      if (portrait) {
        const l = new Image();
        l.onload = () => setFgSrc(l.src);
        l.src = INTRO_MEDIA.foreground;
      }
    };
  }, [mounted, portrait]);

  // Attach media listeners directly (and check current state) so an early
  // error or canplay is never missed.
  useEffect(() => {
    if (!mounted || mode !== "video") return;
    const v = videoRef.current;
    if (!v) return;
    let triedLandscape = !portrait;
    const err = () => {
      if (!triedLandscape) {
        triedLandscape = true;
        v.src = INTRO_MEDIA.video;
        return;
      }
      onVideoError();
    };
    const can = () => onCanPlay();
    v.addEventListener("error", err);
    v.addEventListener("canplay", can, { once: true });
    v.addEventListener("ended", finish);
    if (v.error) err();
    else if (v.readyState >= 3) can();
    return () => {
      v.removeEventListener("error", err);
      v.removeEventListener("canplay", can);
      v.removeEventListener("ended", finish);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, mode, portrait]);
  const onCanPlay = () => {
    videoRef.current?.play().catch(() => {
      // Autoplay refused (e.g. low-power mode): show the finished state.
      setMode("still");
      finish();
    });
  };

  const onTitleTransitionEnd = (e: React.TransitionEvent) => {
    if (e.propertyName !== "transform") return;
    setLocked(false);
    markIntroDone();
  };
  // Safety net if the transition event is missed.
  useEffect(() => {
    if (!titleUp) return;
    const t = setTimeout(() => {
      setLocked(false);
      markIntroDone();
    }, 1800);
    return () => clearTimeout(t);
  }, [titleUp]);

  const video = portrait ? INTRO_MEDIA.videoPortrait : INTRO_MEDIA.video;
  const still = portrait ? INTRO_MEDIA.endStillPortrait : INTRO_MEDIA.endStill;
  const fg = portrait ? INTRO_MEDIA.foregroundPortrait : INTRO_MEDIA.foreground;

  return (
    <section id="top" data-theme="cream" className={`intro ${titleUp ? "is-up" : ""}`} aria-label="Hostota mango pickle">
      <div className="intro__frame">
        <div className="intro__stage" ref={stageRef}>
          {mounted && mode === "video" && (
            <video
              ref={videoRef}
              className="intro__media"
              src={video}
              muted
              playsInline
              preload="auto"
            />
          )}
          {mounted && mode === "still" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="intro__media" src={still} alt="" onError={() => setMode("placeholder")} />
          )}
          {mode === "placeholder" && (
            <div className="intro__media ph" aria-hidden="true">
              <span className="ph__tag">Placeholder · footage pending</span>
              <span className="ph__label">Scene 1 · Crate close-up, pull-back, mangoes drop in</span>
              <span className="ph__path">{video}</span>
            </div>
          )}

          <div className="intro__titleClip">
            <h1 className="intro__title" onTransitionEnd={onTitleTransitionEnd}>
              <span>Mango</span> <em>Pickle</em>
            </h1>
          </div>

          {!mounted ? null : mode !== "placeholder" && fgSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="intro__fg" src={fgSrc} alt="" aria-hidden="true" />
          ) : (
            <div className="intro__fg ph ph--crate" aria-hidden="true">
              <span className="ph__tag">Placeholder · crate + mango cut-out</span>
              <span className="ph__path">{fg}</span>
            </div>
          )}
        </div>
      </div>

      <div className="intro__foot">
        <p className="intro__desc">
          Hand-cut raw mangoes,
          <br />
          pickled the South Indian way.
        </p>
        <p className="intro__loc">
          <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true">
            <path d="M7 0a7 7 0 0 0-7 7c0 5.2 7 11 7 11s7-5.8 7-11a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 7 4.4a2.6 2.6 0 0 1 0 5.2Z" fill="currentColor" />
          </svg>
          Heggarni, Sirsi, Karnataka.
        </p>
      </div>
    </section>
  );
}

function currentScale(el: HTMLElement) {
  const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
  return m.a || 1;
}
