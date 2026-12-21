import { useState } from "react";

const TONES = [
  ["#f3c4ad", "#6e3e29", "#232030", "#49608a"],
  ["#f5d4a4", "#a76a42", "#302025", "#ab4a39"],
  ["#d5e1b9", "#80502f", "#25222b", "#356b54"],
  ["#ccd9f1", "#ba805d", "#2b2026", "#6c57a3"],
  ["#ead1ee", "#985d3d", "#221c22", "#a45c39"],
];

/** 0 is the signed-in student's photo; the rest are drawn placeholders for fictional hostelmates. */
export function Avatar({ n = 0, size = 36 }: { n?: number; size?: number }) {
  const [failed, setFailed] = useState(false);
  const [bg, skin, hair, shirt] = TONES[n % TONES.length];
  if (!n && !failed) {
    return (
      <img src="/photos/aarav.webp" alt="" width={size} height={size} style={{ width: size }}
        className="aspect-square shrink-0 rounded-full object-cover" onError={() => setFailed(true)} />
    );
  }
  const long = n % 2 === 1;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 44 44" className="shrink-0 rounded-full" style={{ background: bg }}>
      <path fill={shirt} d="M3 44c2-10 9-13 19-13s17 3 19 13" />
      <path fill={hair} d={long ? "M11 31V18c0-8 4-12 11-12s12 5 12 12v14l-8-2H17z" : "M11 21c-3-3-2-12 3-13 3-5 16-4 19 2 2 4 1 7 0 11z"} />
      <path fill={skin} d="M18 27h8v8q-4 4-8 0z" />
      <ellipse cx="22" cy="21" rx="10" ry="11" fill={skin} />
      <path fill={hair} d={long ? "M12 18q7-1 12-7 2 4 9 7l-2-8-11-3-7 4z" : "M12 18q5-2 7-6 3 5 13 4l-1-6-11-2-7 5z"} />
      <path d="M17.5 21h.1m8.8 0h.1M19 26q3 2 6 0" fill="none" stroke="#321d19" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
