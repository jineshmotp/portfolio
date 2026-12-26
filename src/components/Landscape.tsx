/* Palakkad at night: the Western Ghats with the gap between them, paddy fields
   and palmyra palms. */
const Palm = ({ x, y, s = 1, lean = 0 }: { x: number; y: number; s?: number; lean?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`} className="palm">
    <path d="M-6 0 Q-3 -90 -4 -190 L4 -190 Q4 -90 7 0 Z" />
    {Array.from({ length: 15 }, (_, i) => {
      const a = -120 + i * (240 / 14)
      const len = 58 - Math.abs(a) * 0.09
      return <path key={i} transform={`translate(0 -192) rotate(${a})`} d={`M-1 0 L-2 ${-len * 0.45} L-15 ${-len * 0.86} L-9 ${-len * 0.9} L-6 ${-len} L0 ${-len * 0.93} L6 ${-len} L9 ${-len * 0.9} L15 ${-len * 0.86} L2 ${-len * 0.45} L1 0 Z`} />
    })}
  </g>
)

export default function Landscape() {
  return (
    <svg className="land" viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle className="sun" data-layer="sun" cx="790" cy="215" r="74" />
      <g data-layer="far">
        <path className="far" d="M-40 320 L0 214 90 150 170 196 250 110 330 172 410 140 500 236 590 262 680 318 770 350 830 384 L830 700 -40 700Z" />
        <path className="far" d="M760 384 L830 346 930 300 1010 238 1090 262 1180 150 1260 206 1350 96 1430 168 1520 130 1640 220 1640 700 820 700Z" />
      </g>
      <g data-layer="near">
        <path className="near" d="M-40 330 Q120 236 280 296 T560 346 Q700 372 800 392 L800 700 -40 700Z" />
        <path className="near" d="M780 392 Q960 362 1120 300 T1390 262 T1640 316 L1640 700 780 700Z" />
      </g>
      <g data-layer="field">
        <path className="field-a" d="M-40 372 Q400 346 800 366 T1640 356 L1640 700 -40 700Z" />
        <Palm x={1512} y={404} s={0.62} lean={2} />
        <Palm x={1566} y={412} s={0.78} lean={-3} />
        <g className="palm-mid"><Palm x={690} y={398} s={0.5} lean={3} /></g>
        <path className="field-b" d="M-40 416 Q300 384 720 420 T1640 398 L1640 700 -40 700Z" />
        <path className="field-c" d="M-40 474 Q420 520 860 466 T1640 470 L1640 700 -40 700Z" />
      </g>
      <g data-layer="front">
        <Palm x={92} y={560} s={1.36} lean={-3} />
        <Palm x={186} y={572} s={1.06} lean={4} />
        <path className="field-d" d="M-40 560 Q380 506 840 556 T1640 536 L1640 760 -40 760Z" />
      </g>
    </svg>
  )
}
