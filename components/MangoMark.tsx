// Symbol-only mark: a mango with stem and leaf, single colour (currentColor) so
// the nav can flip it red/cream. Leaf echoes the leaf in the Hostota Naturals logo.
export const MANGO_PATHS = [
  "M24.5 13.5c-7.6-.4-12.4 6.6-12 15.3.4 8.6 5.6 15.3 12.3 15.2 6.4-.1 10.6-5.9 10.4-13-.1-3.6-1.4-5.8-2.9-8.1-1.6-2.4-2.4-5-4.1-7.1-.9-1.1-2.2-2.2-3.7-2.3Z",
  "M24.2 14.2c-.4-2.6-.1-5 1-7.3l1.8.9c-1 2-1.2 4-.9 6.2l-1.9.2Z",
  "M25.4 8.4c3.2-4.2 8.4-5.6 13.8-3.6-1.9 5.3-7.6 7.6-13.8 5.4-.3-.6-.3-1.3 0-1.8Z",
];

export default function MangoMark({ size = 34, title = "Hostota Naturals" }: { size?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label={title} fill="currentColor">
      <title>{title}</title>
      <g transform="translate(-1 2) rotate(-22 24 27)">
        {MANGO_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
