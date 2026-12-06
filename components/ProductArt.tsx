import { Chilli, Jar, Leaf, Midi, Mango, Pouch, Shadow } from "./art/parts";
import type { Product } from "@/lib/products";

/** Product illustration: jar or pouch with a few ingredients around it. */
export default function ProductArt({ art, compact = false }: { art: Product["art"]; compact?: boolean }) {
  return (
    <svg viewBox="0 0 400 340" className="product-art" role="img" aria-label={label(art)}>
      {!compact && <ellipse cx="200" cy="300" rx="170" ry="26" fill="#EAE3D1" />}
      {art === "midigayi" && (
        <>
          {!compact && (
            <>
              <Leaf x={40} y={140} s={0.9} r={-30} />
              <Shadow cx={70} cy={300} rx={34} ry={6} />
              <Midi x={70} y={278} s={0.8} r={-20} />
              <Shadow cx={330} cy={302} rx={30} ry={5} />
              <Midi x={334} y={282} s={0.7} r={25} />
            </>
          )}
          <g transform="translate(100 30)">
            <Jar kind="midi" title="Midigayi Pickle" sub="TENDER WHOLE MANGO" />
          </g>
        </>
      )}
      {art === "cutmango" && (
        <>
          {!compact && (
            <>
              <Shadow cx={66} cy={302} rx={40} ry={7} />
              <Mango x={66} y={262} s={0.6} r={-60} />
              <Shadow cx={336} cy={304} rx={40} ry={5} />
              <Chilli x={336} y={292} s={0.55} r={-80} />
            </>
          )}
          <g transform="translate(100 30)">
            <Jar kind="cut" title="Cut Mango Pickle" sub="HAND-CUT · COLD-PRESSED OIL" />
          </g>
        </>
      )}
      {art === "pulav" && (
        <>
          {!compact && (
            <>
              <Shadow cx={70} cy={302} rx={40} ry={6} />
              <g transform="translate(40 286)">
                <rect x="0" y="-8" width="62" height="12" rx="5" fill="#8A4B22" transform="rotate(-8)" />
                <rect x="6" y="-4" width="58" height="10" rx="5" fill="#A8602E" transform="rotate(-14)" />
              </g>
              <g transform="translate(332 284)">
                <path d="M0-22l6 14 15 1-11 10 4 15L0 10l-14 8 4-15-11-10 15-1Z" fill="#6E3A1A" />
                <circle r="4" fill="#3A1E0C" />
              </g>
              <g transform="translate(300 300)">
                <ellipse rx="8" ry="5" fill="#9FB04A" />
                <ellipse cx="16" cy="-4" rx="7" ry="4.5" fill="#8EA03E" />
              </g>
            </>
          )}
          <g transform="translate(100 30)">
            <Pouch title="Pulav Powder" sub="SIGNATURE SPICE MIX" />
          </g>
        </>
      )}
    </svg>
  );
}

function label(art: Product["art"]) {
  if (art === "midigayi") return "Glass jar of Hostota Midigayi tender whole mango pickle";
  if (art === "cutmango") return "Glass jar of Hostota traditional cut mango pickle";
  return "Kraft pouch of Hostota Signature Pulav Powder";
}
