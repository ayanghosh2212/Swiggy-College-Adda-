import { useState } from "react";

const STUDENTS = [
  { photo: "/photos/aarav.webp", initials: "AS", bg: "#e8e3da" },
  { photo: "/photos/aditi.webp", initials: "AK", bg: "#f3dfd3" },
  { photo: "/photos/rohan.webp", initials: "RS", bg: "#d9e3d8" },
  { photo: "/photos/arjun.webp", initials: "AM", bg: "#dde2ef" },
  { photo: "/photos/neha.webp", initials: "NV", bg: "#eadce8" },
];

/** Real student photos for Aarav and the four hostelmates across leaderboard, stories, chat, and pools. */
export function Avatar({ n = 0, size = 36 }: { n?: number; size?: number }) {
  const [failed, setFailed] = useState(false);
  const student = STUDENTS[n % STUDENTS.length];
  if (!failed) {
    return (
      <img src={student.photo} alt="" width={size} height={size} style={{ width: size }}
        className="aspect-square shrink-0 rounded-full object-cover" onError={() => setFailed(true)} />
    );
  }
  return (
    <span aria-hidden="true" style={{ width: size, height: size, background: student.bg }}
      className="grid shrink-0 place-items-center rounded-full text-xs font-bold text-ink">
      {student.initials}
    </span>
  );
}
