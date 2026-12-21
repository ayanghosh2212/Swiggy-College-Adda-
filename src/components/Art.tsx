import { Avatar } from "./Avatar";

/** Small line drawings from the Figma banners. */
export function Art({ type }: { type: "mess" | "wallet" | "success" }) {
  if (type === "success") {
    return <div className="flex justify-center -space-x-1 py-3">{[2, 1, 0, 3].map((n) => <div key={n} className="rounded-full border-4 border-[#fff0dc]"><Avatar n={n} size={51} /></div>)}</div>;
  }
  return (
    <svg aria-hidden="true" className="mx-auto" width="130" height="91" viewBox="0 0 130 91">
      <path fill="#ffdfaa" d="M17 60C5 33 39 13 62 17c30-17 60 10 49 37-2 23-29 27-53 22-17 9-36 1-41-16Z" />
      <path d="m15 26 6 6m-6 0 6-6m90 42 7 7m0-7-7 7m0-56 3 5 5 2-5 2-3 5-2-5-5-2 5-2z" stroke="#be570e" strokeWidth="2" fill="none" strokeLinecap="round" />
      {type === "wallet" ? (
        <g stroke="#6e381c" strokeWidth="2.5">
          <rect x="37" y="44" width="57" height="30" rx="7" fill="#dc7434" />
          <path d="M34 52c0-18 6-23 14-23h34c9 0 15 9 15 23z" fill="#ffad42" />
          <path d="M43 54h46" stroke="#ffcb62" />
          <rect x="59" y="46" width="13" height="13" rx="2" fill="#ffda70" />
          <circle cx="40" cy="69" r="10" fill="#ffc550" /><circle cx="93" cy="71" r="10" fill="#ffc550" />
          <path d="M40 65v8m53-6v8" />
        </g>
      ) : (
        <g stroke="#784428" strokeWidth="2">
          <rect x="28" y="24" width="75" height="48" rx="10" fill="#fff5df" />
          <path d="M61 28v39m5-22h32" opacity=".5" />
          <circle cx="44" cy="45" r="12" fill="#f8ac48" />
          <path d="m37 43 3 3 4-5 5 5 2-3" fill="none" />
          <ellipse cx="81" cy="36" rx="10" ry="6" fill="#ffcf68" /><ellipse cx="81" cy="56" rx="12" ry="7" fill="#819e57" />
        </g>
      )}
    </svg>
  );
}
