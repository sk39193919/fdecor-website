// Pre-computed bead positions: r=34, center=(40,40), 12 points starting top
const BEADS = [
  { cx: 40,   cy: 6,    r: 2   }, // top    (cardinal)
  { cx: 57,   cy: 10.6, r: 1.2 },
  { cx: 69.4, cy: 23,   r: 1.2 },
  { cx: 74,   cy: 40,   r: 2   }, // right  (cardinal)
  { cx: 69.4, cy: 57,   r: 1.2 },
  { cx: 57,   cy: 69.4, r: 1.2 },
  { cx: 40,   cy: 74,   r: 2   }, // bottom (cardinal)
  { cx: 23,   cy: 69.4, r: 1.2 },
  { cx: 10.6, cy: 57,   r: 1.2 },
  { cx: 6,    cy: 40,   r: 2   }, // left   (cardinal)
  { cx: 10.6, cy: 23,   r: 1.2 },
  { cx: 23,   cy: 10.6, r: 1.2 },
];

interface LogoProps {
  height?: number;
  className?: string;
}

export default function Logo({ height = 80, className = "" }: LogoProps) {
  const width = Math.round(height * (200 / 80));

  return (
    <svg
      viewBox="0 0 200 80"
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="F Decor Furnishing"
      role="img"
    >
      {/* ── Outer decorative ring ── */}
      <circle cx="40" cy="40" r="37" fill="none" stroke="#C9A84C" strokeWidth="1.5" />
      {/* ── Inner fine ring ── */}
      <circle cx="40" cy="40" r="31" fill="none" stroke="#C9A84C" strokeWidth="0.5" />

      {/* ── Cardinal tick marks between the two rings ── */}
      <line x1="40" y1="9"  x2="40" y2="3"  stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="71" y1="40" x2="77" y2="40" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="40" y1="71" x2="40" y2="77" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="9"  y1="40" x2="3"  y2="40" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />

      {/* ── Ornamental beads ── */}
      {BEADS.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill="#C9A84C" />
      ))}

      {/* ── Large serif F ── */}
      <text
        x="40"
        y="55"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="44"
        fontWeight="bold"
        fill="#C9A84C"
      >
        F
      </text>

      {/* ── "F DECOR" brand name ── */}
      <text
        x="86"
        y="34"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="18"
        fontWeight="bold"
        fill="#C9A84C"
        letterSpacing="2"
      >
        F DECOR
      </text>

      {/* ── Thin separator ── */}
      <line x1="86" y1="42" x2="192" y2="42" stroke="#C9A84C" strokeWidth="0.5" strokeOpacity="0.4" />

      {/* ── "FURNISHING" tagline ── */}
      <text
        x="87"
        y="57"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="9"
        fill="#C9A84C"
        letterSpacing="3.5"
        fillOpacity="0.85"
      >
        FURNISHING
      </text>
    </svg>
  );
}
