"use client";

// Shared SVG definitions (gradients, textures, filters, reusable shapes).
// Rendered once on the page; every illustration references these ids.
// Photo-like textures are painted on a canvas in the browser (lib/textures.ts)
// and swapped in for the simple vector fallbacks once ready.
import { useEffect, useState } from "react";
import { makeTextures, Textures } from "@/lib/textures";

export default function Defs() {
  const [tx, setTx] = useState<Textures | null>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => setTx(makeTextures()));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {/* ---------- filters ---------- */}
        <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#3a2a14" floodOpacity="0.22" />
        </filter>
        <filter id="small-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#2b1c0c" floodOpacity="0.28" />
        </filter>
        <filter id="inner-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feFlood floodColor="#ffffff" floodOpacity="0.85" />
          <feComposite in2="SourceAlpha" operator="out" />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="SourceAlpha" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="glow" />
          </feMerge>
        </filter>
        <filter id="ao" x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="blur-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>

        {/* ---------- mango ---------- */}
        <radialGradient id="g-mango" cx="34%" cy="30%" r="80%">
          <stop offset="0" stopColor="#C6DA4A" />
          <stop offset="0.28" stopColor="#8DB600" />
          <stop offset="0.62" stopColor="#3F7A2A" />
          <stop offset="1" stopColor="#1B4D2B" />
        </radialGradient>
        <radialGradient id="g-midi" cx="36%" cy="32%" r="78%">
          <stop offset="0" stopColor="#B5CF3C" />
          <stop offset="0.4" stopColor="#5E9A2A" />
          <stop offset="1" stopColor="#1B4D2B" />
        </radialGradient>
        <radialGradient id="g-gloss" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6FA53A" />
          <stop offset="0.55" stopColor="#2F6B33" />
          <stop offset="1" stopColor="#1B4D2B" />
        </linearGradient>
        <pattern id="p-speckle" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="scale(2.6)">
          {tx ? <image href={tx.skin} width="22" height="22" /> : (<>
          <circle cx="4" cy="5" r="0.9" fill="#E8F2A6" opacity="0.55" />
          <circle cx="15" cy="9" r="0.7" fill="#1B3A1E" opacity="0.35" />
          <circle cx="9" cy="17" r="0.8" fill="#E8F2A6" opacity="0.45" />
          <circle cx="19" cy="19" r="0.6" fill="#1B3A1E" opacity="0.3" />
        </>)}
        </pattern>
        <linearGradient id="g-flesh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF0C2" />
          <stop offset="1" stopColor="#E9C863" />
        </linearGradient>

        {/* ---------- chilli, spices, oil ---------- */}
        <linearGradient id="g-chilli" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8B1A10" />
          <stop offset="0.45" stopColor="#D9381E" />
          <stop offset="0.7" stopColor="#B32414" />
          <stop offset="1" stopColor="#6E140B" />
        </linearGradient>
        <radialGradient id="g-masala" cx="45%" cy="25%" r="85%">
          <stop offset="0" stopColor="#D9381E" />
          <stop offset="0.55" stopColor="#B02A16" />
          <stop offset="1" stopColor="#8B1A10" />
        </radialGradient>
        <pattern id="p-grain" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(3)">
          {tx ? <image href={tx.masala} width="12" height="12" opacity="0.8" /> : (<>
          <circle cx="2" cy="3" r="0.8" fill="#F2A35C" opacity="0.55" />
          <circle cx="8" cy="2" r="0.6" fill="#4A0D06" opacity="0.5" />
          <circle cx="5" cy="8" r="0.7" fill="#F4C27A" opacity="0.45" />
          <circle cx="10" cy="10" r="0.5" fill="#3A0A05" opacity="0.5" />
        </>)}
        </pattern>
        <linearGradient id="g-oil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E08E0B" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#F5A623" stopOpacity="0.75" />
          <stop offset="0.55" stopColor="#FFE3A3" stopOpacity="0.9" />
          <stop offset="0.7" stopColor="#F5A623" stopOpacity="0.75" />
          <stop offset="1" stopColor="#C97A08" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id="g-oilpool" cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#FFD27A" stopOpacity="0.8" />
          <stop offset="1" stopColor="#E08E0B" stopOpacity="0.65" />
        </radialGradient>
        <linearGradient id="g-pickle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8321A" />
          <stop offset="0.5" stopColor="#99200F" />
          <stop offset="1" stopColor="#5E1008" />
        </linearGradient>
        <pattern id="p-chunks" width="64" height="56" patternUnits="userSpaceOnUse">
          <rect width="64" height="56" fill="url(#g-pickle)" />
          <path d="M4 6l16-3 4 13-15 4Z" fill="#E2B85A" />
          <path d="M4 6l16-3 1 3-16 3Z" fill="#2F6B33" />
          <path d="M34 2l15 2-1 14-15-1Z" fill="#D9AE4E" opacity="0.95" />
          <path d="M34 2l15 2-0.5 3-15-2Z" fill="#3F7A2A" />
          <path d="M22 28l16 1 1 14-16 1Z" fill="#E7C46A" />
          <path d="M22 28l16 1v3l-16-1Z" fill="#2F6B33" />
          <path d="M46 30l14 5-4 14-14-4Z" fill="#D8AA48" opacity="0.9" />
          <path d="M46 30l14 5-1 3-14-5Z" fill="#3F7A2A" />
          <path d="M2 38l14 2-2 13-13-2Z" fill="#DDB55A" opacity="0.9" />
          <path d="M2 38l14 2v3l-14-2Z" fill="#2F6B33" />
          <circle cx="28" cy="20" r="1.8" fill="#2A1408" />
          <circle cx="58" cy="22" r="1.5" fill="#2A1408" />
          <circle cx="40" cy="50" r="1.6" fill="#2A1408" />
          <circle cx="12" cy="28" r="1.2" fill="#F5A623" opacity="0.9" />
          <circle cx="52" cy="10" r="1.1" fill="#F2A35C" opacity="0.8" />
          <path d="M0 24c12-3 20 2 30 0s20 4 34 1" stroke="#F5A623" strokeWidth="1.5" fill="none" opacity="0.35" />
        </pattern>
        <pattern id="p-midichunks" width="44" height="40" patternUnits="userSpaceOnUse">
          <rect width="44" height="40" fill="url(#g-pickle)" />
          <ellipse cx="12" cy="12" rx="9" ry="8" fill="url(#g-midi)" />
          <ellipse cx="9" cy="9" rx="3" ry="2" fill="#fff" opacity="0.35" />
          <ellipse cx="33" cy="29" rx="9" ry="8" fill="url(#g-midi)" />
          <ellipse cx="30" cy="26" rx="3" ry="2" fill="#fff" opacity="0.3" />
          <circle cx="32" cy="8" r="1.5" fill="#2A1408" />
          <circle cx="14" cy="32" r="1.4" fill="#2A1408" />
        </pattern>

        {/* ---------- glass, lids, packaging ---------- */}
        <linearGradient id="g-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="0.14" stopColor="#FFF8EA" stopOpacity="0.25" />
          <stop offset="0.3" stopColor="#FFF8EA" stopOpacity="0.06" />
          <stop offset="0.7" stopColor="#FFF8EA" stopOpacity="0.06" />
          <stop offset="0.86" stopColor="#FFF8EA" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="g-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3C7A52" />
          <stop offset="0.45" stopColor="#234F32" />
          <stop offset="1" stopColor="#143220" />
        </linearGradient>
        <pattern id="p-ridges" width="7" height="10" patternUnits="userSpaceOnUse">
          <rect width="3" height="10" fill="#ffffff" opacity="0.12" />
          <rect x="3" width="1.5" height="10" fill="#000000" opacity="0.18" />
        </pattern>
        <linearGradient id="g-kraft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9A679" />
          <stop offset="1" stopColor="#A67B5B" />
        </linearGradient>
        <linearGradient id="g-kraft-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#A9845A" />
          <stop offset="1" stopColor="#7E5B3E" />
        </linearGradient>
        <pattern id="p-fiber" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="scale(2.5)">
          {tx ? <image href={tx.kraft} width="40" height="40" opacity="0.75" /> : (<>
          <path d="M2 6l9 2M20 3l7-1M30 14l8 3M6 22l10-2M24 30l6 3M3 36l8-1M33 34l5-4" stroke="#6E4E30" strokeWidth="0.7" opacity="0.35" />
          <path d="M14 14l6 1M28 22l5 1M10 30l4-2" stroke="#E8CFA6" strokeWidth="0.7" opacity="0.4" />
        </>)}
        </pattern>
        <linearGradient id="g-label" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF8F0" />
          <stop offset="1" stopColor="#EDE6D3" />
        </linearGradient>

        {/* ---------- wood, weave, ceramic, metal ---------- */}
        <linearGradient id="g-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C48A50" />
          <stop offset="0.5" stopColor="#A66E3A" />
          <stop offset="1" stopColor="#7F4F25" />
        </linearGradient>
        <linearGradient id="g-wood-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8A5A2E" />
          <stop offset="1" stopColor="#5E3B1B" />
        </linearGradient>
        <pattern id="p-woodgrain" width="120" height="14" patternUnits="userSpaceOnUse" patternTransform="scale(2.4 3)">
          {tx ? <image href={tx.wood} width="120" height="14" opacity="0.7" preserveAspectRatio="none" /> : (<>
          <path d="M0 4c30-3 60 3 120-1M0 10c40 2 80-3 120 1" stroke="#5E3B1B" strokeWidth="0.8" fill="none" opacity="0.35" />
          <ellipse cx="70" cy="7" rx="5" ry="1.6" fill="none" stroke="#5E3B1B" strokeWidth="0.7" opacity="0.3" />
        </>)}
        </pattern>
        <linearGradient id="g-bamboo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3C27E" />
          <stop offset="1" stopColor="#A9803F" />
        </linearGradient>
        <pattern id="p-weave" width="24" height="16" patternUnits="userSpaceOnUse">
          <rect width="24" height="16" fill="url(#g-bamboo)" />
          <path d="M0 4h12M12 12h12" stroke="#7A5A26" strokeWidth="1.2" opacity="0.5" />
          <rect x="0" y="0" width="12" height="8" fill="#F1D99E" opacity="0.35" />
          <rect x="12" y="8" width="12" height="8" fill="#F1D99E" opacity="0.35" />
          <path d="M12 0v8M0 8v8M24 8v8" stroke="#6B4C1E" strokeWidth="1" opacity="0.55" />
        </pattern>
        <linearGradient id="g-ceramic" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B89B6A" />
          <stop offset="0.35" stopColor="#EADFC6" />
          <stop offset="0.6" stopColor="#D8C59E" />
          <stop offset="1" stopColor="#9C7F52" />
        </linearGradient>
        <linearGradient id="g-glaze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A4A22" />
          <stop offset="1" stopColor="#4E2C12" />
        </linearGradient>
        <linearGradient id="g-iron" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A5550" />
          <stop offset="1" stopColor="#1F1C1A" />
        </linearGradient>
        <linearGradient id="g-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8C6420" />
          <stop offset="0.35" stopColor="#E8C46A" />
          <stop offset="0.55" stopColor="#C89A3A" />
          <stop offset="1" stopColor="#6E4C16" />
        </linearGradient>
        <linearGradient id="g-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F4F2" />
          <stop offset="0.5" stopColor="#B9BDBF" />
          <stop offset="1" stopColor="#7E8487" />
        </linearGradient>
        <linearGradient id="g-cloth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3EBD8" />
          <stop offset="1" stopColor="#D9CBA9" />
        </linearGradient>


        {/* ---------- photo-like texture patterns (painted in the browser) ---------- */}
        <pattern id="t-grain" width="160" height="160" patternUnits="userSpaceOnUse">
          {tx && <image href={tx.grain} width="160" height="160" />}
        </pattern>
        <pattern id="t-plaster" x="-200" y="-200" width="1400" height="1040" patternUnits="userSpaceOnUse">
          {tx ? <image href={tx.plaster} width="1400" height="1040" preserveAspectRatio="none" /> : <rect width="1400" height="1040" fill="#EFE8D8" />}
        </pattern>
        <pattern id="t-table" width="1024" height="256" patternUnits="userSpaceOnUse">
          {tx ? <image href={tx.table} width="1024" height="256" preserveAspectRatio="none" /> : <rect width="1024" height="256" fill="#8A5A30" />}
        </pattern>
        <pattern id="t-ceramic" width="128" height="128" patternUnits="userSpaceOnUse">
          {tx && <image href={tx.ceramic} width="128" height="128" opacity="0.55" />}
        </pattern>
        <pattern id="t-masala" width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="scale(0.8)">
          {tx ? <image href={tx.masala} width="96" height="96" /> : <rect width="96" height="96" fill="#B02A16" />}
        </pattern>

        {/* ---------- extra filters ---------- */}
        <filter id="mb1" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="0.5 2.5" /></filter>
        <filter id="mb2" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="0.8 5" /></filter>
        <filter id="mb3" x="-20%" y="-80%" width="140%" height="260%"><feGaussianBlur stdDeviation="1 9" /></filter>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
        <radialGradient id="g-vignette" cx="50%" cy="45%" r="75%">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1a08" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id="g-tabletop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2d8" stopOpacity="0.28" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1a0e04" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id="g-window" cx="22%" cy="8%" r="80%">
          <stop offset="0" stopColor="#FFF6DE" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#FFF6DE" stopOpacity="0.15" />
          <stop offset="1" stopColor="#FFF6DE" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-mango2" cx="34%" cy="30%" r="80%">
          <stop offset="0" stopColor="#E4E27A" />
          <stop offset="0.3" stopColor="#A9C23A" />
          <stop offset="0.65" stopColor="#5E8E2E" />
          <stop offset="1" stopColor="#2A5A28" />
        </radialGradient>
        <radialGradient id="g-mango3" cx="36%" cy="28%" r="82%">
          <stop offset="0" stopColor="#A9CC4A" />
          <stop offset="0.3" stopColor="#5E962C" />
          <stop offset="0.7" stopColor="#2C5E2A" />
          <stop offset="1" stopColor="#163C20" />
        </radialGradient>
        <symbol id="s-mango2" viewBox="0 0 120 150" overflow="visible">
          <path d="M58 20C30 22 12 54 14 90c2 34 22 56 50 54 28-2 46-28 44-64-2-22-10-36-22-48-8-8-16-12-28-12Z" fill="url(#g-mango2)" />
          <path d="M58 20C30 22 12 54 14 90c2 34 22 56 50 54 28-2 46-28 44-64-2-22-10-36-22-48-8-8-16-12-28-12Z" fill="url(#p-speckle)" />
          <path d="M98 60c6 20 4 42-8 60-6 9-14 16-24 20 20-14 32-40 32-80Z" fill="#0F2E19" opacity="0.25" />
          <ellipse cx="40" cy="56" rx="11" ry="18" fill="url(#g-gloss)" transform="rotate(-24 40 56)" opacity="0.8" />
          <ellipse cx="72" cy="112" rx="4" ry="3" fill="#5A3A12" opacity="0.35" />
          <path d="M58 22c-1-7 0-12 3-16" stroke="#4A3315" strokeWidth="4" strokeLinecap="round" fill="none" />
        </symbol>
        <symbol id="s-mango3" viewBox="0 0 120 150" overflow="visible">
          <path d="M62 16C32 14 10 48 12 88c2 38 26 58 54 56 28-2 44-30 42-64-1-22-10-38-22-50-8-8-14-14-24-14Z" fill="url(#g-mango3)" />
          <path d="M62 16C32 14 10 48 12 88c2 38 26 58 54 56 28-2 44-30 42-64-1-22-10-38-22-50-8-8-14-14-24-14Z" fill="url(#p-speckle)" />
          <path d="M96 56c8 18 8 42-4 62-6 10-16 18-26 22 22-12 34-38 30-84Z" fill="#0A2412" opacity="0.3" />
          <ellipse cx="38" cy="50" rx="12" ry="19" fill="url(#g-gloss)" transform="rotate(-18 38 50)" opacity="0.75" />
          <path d="M40 100c4 2 8 2 10-1" stroke="#3E2A0E" strokeWidth="1.2" opacity="0.35" fill="none" />
          <path d="M62 18c0-8 2-13 6-17" stroke="#4A3315" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M68 4c10-6 26-6 34 2-9 8-24 9-34-2Z" fill="url(#g-leaf)" />
        </symbol>
        <symbol id="s-cube2" viewBox="0 0 40 40" overflow="visible">
          <path d="M3 14l12-9 21 5-12 9z" fill="#FBF0C2" />
          <path d="M3 14l21 5v14L3 28z" fill="url(#g-flesh)" />
          <path d="M24 19l12-9v14l-12 9z" fill="#2F6B33" />
          <path d="M24 19l12-9v3l-12 9z" fill="#9BC23A" opacity="0.75" />
        </symbol>
        <symbol id="s-cube3" viewBox="0 0 40 40" overflow="visible">
          <path d="M6 10l15-6 13 7-14 7z" fill="#F7E7AE" />
          <path d="M6 10l14 8v18L6 29z" fill="url(#g-flesh)" />
          <path d="M20 18l14-7v17l-14 8z" fill="#3F7A2A" />
          <path d="M20 18l14-7v2l-14 8z" fill="#8DB600" opacity="0.7" />
          <circle cx="12" cy="20" r="1" fill="#fff" opacity="0.7" />
        </symbol>

        {/* ---------- reusable shapes ---------- */}
        <symbol id="s-mango" viewBox="0 0 120 150" overflow="visible">
          <path d="M60 18C28 18 8 52 12 92c4 36 26 54 52 52 30-2 48-30 46-66-1-20-8-34-20-46C82 22 72 18 60 18Z" fill="url(#g-mango)" />
          <path d="M60 18C28 18 8 52 12 92c4 36 26 54 52 52 30-2 48-30 46-66-1-20-8-34-20-46C82 22 72 18 60 18Z" fill="url(#p-speckle)" />
          <path d="M96 52c8 18 8 44-4 64-6 10-16 18-26 22 22-12 34-38 30-86Z" fill="#0F2E19" opacity="0.28" />
          <ellipse cx="40" cy="52" rx="13" ry="20" fill="url(#g-gloss)" transform="rotate(-20 40 52)" />
          <ellipse cx="36" cy="46" rx="3.5" ry="7" fill="#fff" opacity="0.6" transform="rotate(-20 36 46)" />
          <path d="M60 20c0-8 2-14 6-18" stroke="#4A3315" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M66 6c12-8 30-8 40 0-10 10-28 12-40 0Z" fill="url(#g-leaf)" />
          <path d="M68 6c10-2 22-2 34 0" stroke="#A9D06A" strokeWidth="1" opacity="0.6" fill="none" />
        </symbol>
        <symbol id="s-midi" viewBox="0 0 70 80" overflow="visible">
          <path d="M35 12C16 12 6 30 8 48c2 18 14 28 28 27 17-1 27-16 25-34C60 24 50 12 35 12Z" fill="url(#g-midi)" />
          <path d="M35 12C16 12 6 30 8 48c2 18 14 28 28 27 17-1 27-16 25-34C60 24 50 12 35 12Z" fill="url(#p-speckle)" />
          <ellipse cx="24" cy="32" rx="7" ry="10" fill="url(#g-gloss)" transform="rotate(-20 24 32)" />
          <path d="M35 13c0-5 1-9 3-11" stroke="#4A3315" strokeWidth="3" strokeLinecap="round" fill="none" />
        </symbol>
        <symbol id="s-chilli" viewBox="0 0 40 180" overflow="visible">
          <path d="M14 22c-6 30-4 70 2 106 4 22 10 38 16 48 2-16 4-40 4-70 0-34-4-62-10-84-4-6-10-6-12 0Z" fill="url(#g-chilli)" />
          <path d="M18 34c-2 30 0 70 6 110" stroke="#FFB199" strokeWidth="2" strokeLinecap="round" opacity="0.55" fill="none" />
          <path d="M24 60c2 8 2 16 0 24M20 100c3 6 3 12 1 18M27 128c2 6 2 10 0 14" stroke="#5E0F07" strokeWidth="1.4" opacity="0.45" fill="none" />
          <path d="M10 24c4-8 14-10 20-2-6 4-14 5-20 2Z" fill="#3F7A2A" />
          <path d="M20 18c0-8 2-14 8-18" stroke="#3F7A2A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </symbol>
        <symbol id="s-cube" viewBox="0 0 40 40" overflow="visible">
          <path d="M4 12l14-8 18 6-14 8z" fill="#FBF0C2" />
          <path d="M4 12l18 6v18L4 30z" fill="url(#g-flesh)" />
          <path d="M22 18l14-8v18l-14 8z" fill="#3F7A2A" />
          <path d="M22 18l14-8v3l-14 8z" fill="#8DB600" opacity="0.8" />
          <path d="M6 14l14 5" stroke="#fff" strokeWidth="1" opacity="0.6" />
        </symbol>
        <symbol id="s-leaf" viewBox="0 0 80 40" overflow="visible">
          <path d="M2 20C20 2 56 0 78 20 56 40 20 38 2 20Z" fill="url(#g-leaf)" />
          <path d="M4 20h70M24 20l10-8M40 20l10-9M24 20l10 8M40 20l10 9" stroke="#A9D06A" strokeWidth="1" opacity="0.55" fill="none" />
        </symbol>
        <symbol id="s-mustard" viewBox="0 0 10 10">
          <circle cx="5" cy="5" r="4" fill="#3A2410" />
          <circle cx="3.8" cy="3.6" r="1.3" fill="#A07A50" opacity="0.7" />
        </symbol>
        <symbol id="s-fenugreek" viewBox="0 0 10 8">
          <path d="M1 4c0-3 3-3 4-3s4 0 4 3-3 3-4 3-4 0-4-3Z" fill="#C99A3A" />
          <path d="M3 3c1-1 3-1 4 0" stroke="#F1D18A" strokeWidth="0.8" fill="none" />
        </symbol>
      </defs>
    </svg>
  );
}
