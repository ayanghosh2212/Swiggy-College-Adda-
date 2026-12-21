import { useAdda } from "../state/store";
import { Icon } from "./Icon";

export function Mark({ size = 40 }: { size?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-[13px] bg-[#e8590c]" style={{ width: size, height: size }}>
      <svg aria-hidden="true" width="24" height="25" viewBox="0 0 24 26" fill="none">
        <path fill="#fff" d="M12 1a10 10 0 0 0-10 10c0 5 6.3 11.8 9.3 14.6l.6.4c3.3-3 8.5-8.7 9.7-13.3H10.8l2-2.7H22A10 10 0 0 0 12 1Z" />
        <path fill="#e8590c" d="m14.4 3.4-7.2 9.4h4.9l-2.5 5.6 7.4-8.8h-5z" />
      </svg>
    </span>
  );
}

export function Logo({ campus }: { campus: boolean }) {
  const { pickDrop, nav, s } = useAdda();
  return (
    <div className="flex items-center gap-2.5">
      <button aria-label="Swiggy Home" onClick={() => nav.reset("swiggy")} className="rounded-[13px]"><Mark /></button>
      {campus ? (
        <span className="leading-none">
          <span className="block text-[12px] font-extrabold tracking-[.18em] text-rust">SWIGGY</span>
          <span className="block font-display text-[21px] font-extrabold tracking-tight">College Adda<span className="text-ember">.</span></span>
        </span>
      ) : (
        <span className="leading-none">
          <span className="block text-[22px] font-extrabold tracking-tight text-[#b34008]">Swiggy</span>
          <button onClick={() => pickDrop(true)} aria-label={`Delivering to ${s.drop.hostel} ${s.drop.point}, NIT Jamshedpur. Change location`}
            className="relative mt-1 flex items-center gap-0.5 rounded text-sm font-semibold before:absolute before:-inset-x-2 before:-inset-y-3">
            <Icon name="pin" size={14} /> NIT Jamshedpur <Icon name="down" size={13} />
          </button>
        </span>
      )}
    </div>
  );
}
