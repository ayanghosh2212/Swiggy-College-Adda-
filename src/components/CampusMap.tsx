const ROADS = "M-20 190 88 151 151 152 190 112 234 108 296 53 380 43 M107 225l-8-70 16-65-41-82 M190 111l-4-116 M222 225l-19-62 31-54 12-109 M0 74l91 9 54-35 205 9";
const ROUTE = "M78 145 100 146 151 146 179 121 190 112 234 108 248 78 297 53";
const STOPS = [[78, 145], [179, 121], [248, 78], [297, 53]];
const BLOCKS = [[20, 104, 53, 28], [120, 85, 30, 36], [262, 82, 48, 22], [132, 177, 48, 21], [249, 133, 60, 38], [275, 16, 45, 21]];

export function CampusMap({ stage }: { stage: number }) {
  const [x, y] = STOPS[stage];
  return (
    <svg role="img" aria-label="Campus map showing delivery route from the main road to Hostel J Gate" viewBox="0 0 350 225" className="w-full rounded-[20px] bg-[#151e30]">
      <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" stroke="#283449" strokeWidth=".6" /></pattern></defs>
      <rect width="350" height="225" fill="url(#grid)" />
      <path d={ROADS} stroke="#344257" strokeWidth="12" fill="none" />
      <path d={ROADS} stroke="#1e2a3f" strokeWidth="7" fill="none" />
      <g fill="#334454" stroke="#415469">{BLOCKS.map(([bx, by, w, h]) => <rect key={`${bx}-${by}`} x={bx} y={by} width={w} height={h} rx="4" />)}</g>
      <path d={ROUTE} stroke="#fb801a" opacity=".24" strokeWidth="15" fill="none" />
      <path d={ROUTE} stroke="#ff9a42" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="297" cy="53" r="6" fill="#ffd6a0" />
      <g style={{ transform: `translate(${x}px, ${y}px)`, transition: "transform .7s cubic-bezier(.3,.7,.2,1)" }}>
        <circle r="12" fill="#fc8019" stroke="#fff0dc" strokeWidth="2" />
        <path d="M-4 2l4-6 4 6-4-1z" fill="#161a26" />
      </g>
      <g fill="#e5e9f2" fontSize="12" fontWeight="700">
        <text x="15" y="207">NIT Jamshedpur Campus</text><text x="258" y="124">Hostel J</text><text x="247" y="43">Hostel J Gate</text>
      </g>
    </svg>
  );
}
