/*
 * Jali: the carved stone lattice of Shekhawati havelis, Sikar's own region.
 * Eight-pointed stars touch at their tips and leave pointed crosses between
 * them. A subtle branded texture, used instead of a generic pattern.
 */
const R = 28;
const TILE = R * 2;
const f = (n: number) => n.toFixed(2);

function star(cx: number, cy: number, scale: number) {
  const inner = (R * Math.cos(Math.PI / 4)) / Math.cos(Math.PI / 8);
  return Array.from({ length: 16 }, (_, k) => {
    const a = (k * Math.PI) / 8;
    const r = (k % 2 ? inner : R) * scale;
    return `${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`;
  }).join(' ');
}

function cross(cx: number, cy: number, scale: number) {
  const quarter: [number, number][] = [[28, 0], [19.8, 8.2], [8.2, 8.2], [8.2, 19.8]];
  const pts: string[] = [];
  for (let q = 0; q < 4; q++) {
    for (const [x, y] of quarter) {
      const [rx, ry] = [[x, y], [-y, x], [-x, -y], [y, -x]][q];
      pts.push(`${f(cx + rx * scale)},${f(cy + ry * scale)}`);
    }
  }
  return pts.join(' ');
}

const STAR = star(R, R, 0.84);
const CROSSES = [[0, 0], [TILE, 0], [0, TILE], [TILE, TILE]].map(([x, y]) => cross(x, y, 0.76));

export type JaliProps = {
  /** Unique on the page: names the SVG pattern. */
  id: string;
  /** Colour inside the openings, and the light that catches their edge. */
  hole: string;
  light: string;
  className?: string;
};

export default function Jali({ id, hole, light, className }: JaliProps) {
  const openings = (
    <>
      <polygon points={STAR} />
      {CROSSES.map((c) => (
        <polygon key={c} points={c} />
      ))}
    </>
  );
  return (
    <svg aria-hidden="true" className={className} style={{ position: 'absolute', inset: 0, height: '100%', width: '100%', pointerEvents: 'none' }}>
      <defs>
        <pattern id={id} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
          <g fill={light} transform="translate(0 1.4)">{openings}</g>
          <g fill={hole}>{openings}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
