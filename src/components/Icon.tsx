const PATHS = {
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9 M10 21h4",
  chevron: "m9 18 6-6-6-6",
  down: "m6 9 6 6 6-6",
  back: "m12 5-7 7 7 7 M5 12h14",
  arrow: "M4 12h15 m-6-6 6 6-6 6",
  coins: "M19 6c0 2-3 4-7 4S5 8 5 6s3-4 7-4 7 2 7 4Z M5 6v6c0 2 3 4 7 4s7-2 7-4V6 M5 12v6c0 2 3 4 7 4s7-2 7-4v-6",
  flame: "M12 22c-5 0-8-3-8-7 0-3 2-6 4-8 0 3 2 4 2 4 2-2 3-5 2-9 5 4 8 8 8 13 0 4-3 7-8 7Z M10 20c-1-2 0-4 2-6 2 2 3 4 2 6",
  bolt: "m13 2-9 12h7l-1 8 10-12h-8l1-8Z",
  poll: "M4 3h16v18H4z M8 16v-4 m4 4V8 m4 8v-6",
  utensils: "M4 3v6a3 3 0 0 0 6 0V3 M7 3v18 M20 3c-4 1-5 5-5 10h5 M20 3v18",
  pot: "M3 10h18 M6 10v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8 M5 7h14 M10 7V4h4v3",
  game: "M7 7h10c3 0 5 7 4 10-1 2-4 0-6-2H9c-2 2-5 4-6 2-1-3 1-10 4-10Z M6 11h4 m-2-2v4 m7-1h.1 m3-2h.1",
  math: "M4 7h6 M7 4v6 m7-3h6 M4 17h6 m5-2 4 4 m0-4-4 4",
  puzzle: "M4 4h6a2 2 0 1 1 4 0h6v6a2 2 0 1 1 0 4v6h-6a2 2 0 1 0-4 0H4v-6a2 2 0 1 0 0-4z",
  memory: "M8 3h12v15H8z M5 7H4v14h12v-1 M14 7v7 m-3-3.5h6",
  moon: "M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z",
  home: "m3 10 9-7 9 7v10h-6v-6H9v6H3z",
  trophy: "M7 3h10v7a5 5 0 0 1-10 0Z M7 5H3v3a4 4 0 0 0 4 4 m10-7h4v3a4 4 0 0 1-4 4 m-5 3v5 m-4 1h8",
  chat: "M21 11a8 8 0 0 1-8 8H5l-3 2V11a9 9 0 0 1 19 0Z M7 11h.1 m4 0h.1 m4 0h.1",
  search: "M15 15l5 5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  heart: "M12 20 4 12C-2 6 7 1 12 7c5-6 14-1 8 5z",
  bag: "M4 8h16l1 13H3L4 8Z M8 9V6a4 4 0 0 1 8 0v3",
  clock: "M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  plus: "M5 12h14 m-7-7v14",
  minus: "M5 12h14",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 m20 0v-2a4 4 0 0 0-3-4 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z m4-4a4 4 0 0 1 0 8",
  check: "m5 12 4 4L19 6",
  bike: "M10 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z m12 0a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M6 16l5-8h4l3 8 M9 5h4",
  phone: "M6 3H3v4c0 7 7 14 14 14h4v-4l-5-2-2 2c-3-1-6-4-7-7l2-2z",
  gift: "M3 9h18v4H3z M5 13v8h14v-8 M12 9v12 M12 9C4 10 4 2 8 3c2 0 4 4 4 6Zm0 0c8 1 8-7 4-6-2 0-4 4-4 6Z",
  send: "m2 3 20 9-20 9 4-9-4-9Z M6 12h16",
  smile: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M8 14c1 4 7 4 8 0 M9 9h.1 m6 0h.1",
  clip: "m9 13 6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l9-9",
  close: "m6 6 12 12M18 6 6 18",
  spark: "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",
  menu: "M4 6h16 M4 12h16 M4 18h16",
  camera: "M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  gallery: "M3 3h18v18H3z M4 17l5-5 4 4 3-3 5 5 M15 8h.1",
  flip: "M4 11a8 8 0 0 1 14-5l2 2 m0-5v5h-5 M20 13a8 8 0 0 1-14 5l-2-2 m0 5v-5h5",
  cap: "m2 9 10-5 10 5-10 5-10-5Z m4 2v5c3 4 9 4 12 0v-5 M22 9v7",
  filter: "M4 6h16 M7 12h10 M10 18h4",
  tag: "M3 12V4h8l10 10-8 8L3 12Z M8 8h.1",
  percent: "M6 18 18 6 M7.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z m9 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  user: "M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20, fill = false }: { name: IconName | (string & {}); size?: number; fill?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={PATHS[name as IconName] ?? PATHS.spark} />
    </svg>
  );
}
