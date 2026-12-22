import { streakOf, useAdda } from "../state/store";
import { Icon } from "./Icon";
import { Count } from "./ui";

export function Stats({ dark = false }: { dark?: boolean }) {
  const { s, nav } = useAdda();
  const items = [
    { icon: "coins", value: s.coins, suffix: "", label: "Adda Coins", color: "text-[#f7c45a]" },
    { icon: "flame", value: streakOf(s), suffix: " days", label: "Streak", color: "text-[#ff9a65]" },
    { icon: "bolt", value: s.xp, suffix: "", label: "Total XP", color: "text-[#bfb0ff]" },
  ];
  return (
    <div className={`grid grid-cols-3 divide-x rounded-[18px] px-1 py-2 ${dark ? "divide-white/15 bg-midnight text-white" : "divide-[#eee9e0] border border-[#eee9e0] bg-white"}`}>
      {items.map((i) => (
        <button key={i.label} onClick={() => nav.go("wallet")} className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg px-1">
          <span className="flex items-center gap-1.5 text-[16px] font-extrabold">
            <span className={dark ? i.color : "text-rust"}><Icon name={i.icon} size={17} /></span>
            <span><Count value={i.value} />{i.suffix}</span>
          </span>
          <span className={`text-sm font-semibold ${dark ? "text-[#d9dce8]" : "text-[#5f5a53]"}`}>{i.label}</span>
        </button>
      ))}
    </div>
  );
}
