import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Icon";

export const card = "rounded-[20px] border border-[#eee9e0] bg-white shadow-[0_2px_8px_#291c0e06]";
export const darkCard = "rounded-[19px] border border-[#343c50] bg-[#1b2335]";
export const eyebrow = "text-[12px] font-semibold uppercase tracking-[.06em]";
export const title = "font-display text-xl font-bold leading-tight tracking-tight";
export const muted = "text-sm font-normal leading-[1.5] text-[#5f5a53]";
const button = "flex min-h-12 items-center justify-center gap-2 rounded-[15px] px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:bg-[#e4e0d9] disabled:bg-none disabled:text-[#655f56]";
export const primary = `${button} bg-linear-to-r from-[#ff9b45] to-[#fc8019] text-[#281406] hover:brightness-105`;
export const outline = `${button} border border-current`;

/** Number that eases to its new value; screen readers get the final value only. */
export function Count({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const last = useRef(value);
  useEffect(() => {
    const from = last.current;
    if (from === value) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      last.current = value;
      setShown(value);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / 500);
      last.current = Math.round(from + (value - from) * (1 - (1 - t) ** 3));
      setShown(last.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <span className="tabular-nums">
      <span className="sr-only">{value.toLocaleString("en-IN")}</span>
      <span aria-hidden="true">{shown.toLocaleString("en-IN")}</span>
    </span>
  );
}

export function Stars({ value, onChange, label }: { value: number; onChange?: (n: number) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" aria-label={`${n} out of 5 stars · ${label}`} aria-pressed={value === n} disabled={!onChange}
          onClick={() => onChange?.(n)} className={`grid size-11 place-items-center ${n <= value ? "text-[#a95104]" : "text-[#796f61]"}`}>
          <Icon name="star" size={21} fill={n <= value} />
        </button>
      ))}
    </div>
  );
}

export function IconButton({ name, label, onClick, className = "", pressed }: {
  name: string; label: string; onClick: () => void; className?: string; pressed?: boolean;
}) {
  return (
    <button type="button" aria-label={label} aria-pressed={pressed} onClick={onClick}
      className={`grid size-11 shrink-0 place-items-center rounded-full ${className}`}>
      <Icon name={name} fill={pressed} />
    </button>
  );
}

export function Progress({ value, dark = false }: { value: number; dark?: boolean }) {
  return (
    <div className={`h-2.5 overflow-hidden rounded-full ${dark ? "bg-[#394053]" : "bg-[#f1eae0]"}`}>
      <div className="h-full rounded-full bg-ember transition-[width] duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex w-fit items-center gap-1.5 rounded-full bg-[#fff0dc] px-2.5 py-1 text-[12px] font-semibold text-[#823607] ${className}`}>{children}</span>;
}

export function Heading({ title, action, onClick }: { title: string; action?: string; onClick?: () => void }) {
  return (
    <div className="flex min-h-10 items-center justify-between gap-2">
      <h2 className="text-[19px] font-semibold leading-tight tracking-tight lg:text-[22px]">{title}</h2>
      {action && (
        <button onClick={onClick} className="flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-rust">
          {action}<Icon name="chevron" size={15} />
        </button>
      )}
    </div>
  );
}

/** Centered peach banner that opens most campus screens. */
export function Banner({ label, heading, text, art }: { label: string; heading: string; text: string; art?: ReactNode }) {
  return (
    <div className="rounded-[23px] bg-[#fff0db] px-5 py-4 text-center lg:py-7">
      {art}
      <p className={`${eyebrow} text-rust`}>{label}</p>
      <h2 className="type-hero mt-1">{heading}</h2>
      <p className={`${muted} mt-2`}>{text}</p>
    </div>
  );
}

export function Chips<T extends string>({ options, value, onChange, label = "Filters", scroll = false }: {
  options: readonly T[]; value: T | ""; onChange: (v: T) => void; label?: string; scroll?: boolean;
}) {
  return (
    <div role="group" aria-label={label} className={scroll ? "no-scrollbar -mx-3.5 flex gap-1.5 overflow-x-auto px-3.5 py-0.5 lg:mx-0 lg:flex-wrap lg:px-0" : "flex flex-wrap gap-1.5"}>
      {options.map((o) => (
        <button key={o} aria-pressed={value === o} onClick={() => onChange(o)}
          className={`min-h-11 shrink-0 rounded-full border px-3.5 text-sm font-bold ${value === o ? "border-midnight bg-midnight text-white" : "border-[#e7e0d5] bg-white text-[#47413a]"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function SearchField({ value, onChange, placeholder, dark = false, autoFocus = false, className = "" }: {
  value: string; onChange: (v: string) => void; placeholder: string; dark?: boolean; autoFocus?: boolean; className?: string;
}) {
  return (
    <label className={`flex min-h-12 items-center gap-2.5 rounded-[14px] border px-3.5 focus-within:border-ember ${dark ? "border-[#495269] bg-[#222b40]" : "border-[#e9dfd2] bg-white text-[#463d35] shadow-[0_4px_12px_#59260409]"} ${className}`}>
      <Icon name="search" size={19} />
      <input type="search" autoFocus={autoFocus} value={value} placeholder={placeholder} aria-label={placeholder}
        onChange={(e) => onChange(e.target.value)} className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
      {value && (
        <button type="button" aria-label="Clear search" onClick={() => onChange("")} className="-mr-2 grid size-9 place-items-center rounded-full">
          <Icon name="close" size={16} />
        </button>
      )}
    </label>
  );
}

/** Native dialog: bottom sheet on phones when `sheet` is set, centered card otherwise. */
export function Modal({ open, onClose, heading, children, sheet = false, hideHeading = false }: {
  open: boolean; onClose: () => void; heading: string; children: ReactNode; sheet?: boolean; hideHeading?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const el = ref.current;
    if (open && !el?.open) el?.show();
    if (!open && el?.open) el.close();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  const place = sheet
    ? "inset-x-0 top-auto bottom-0 w-full max-w-none rounded-t-[26px] sm:inset-0 sm:m-auto sm:h-fit sm:max-w-[440px] sm:rounded-[23px]"
    : "inset-0 m-auto h-fit w-[calc(100%-32px)] max-w-[354px] rounded-[23px]";
  const root = document.getElementById("root");
  if (!root) return null;
  return createPortal(
    <div
      className={open ? "fixed inset-0 z-50 bg-[#121827a8]" : "pointer-events-none fixed inset-0 z-50"}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <dialog ref={ref} aria-labelledby={id} aria-modal="true" onClose={onClose}
        className={`fixed max-h-[88%] overflow-y-auto bg-cream text-ink shadow-2xl ${place}`}>
        {open && (
          <div className="p-4.5 pb-[max(18px,env(safe-area-inset-bottom))]">
            <div className={hideHeading ? "absolute top-3 right-3 z-10" : "mb-1 flex items-center justify-between gap-2"}>
              <h2 id={id} className={hideHeading ? "sr-only" : title}>{heading}</h2>
              <IconButton name="close" label="Close dialog" onClick={onClose} className={hideHeading ? "bg-white shadow-md" : ""} />
            </div>
            {children}
          </div>
        )}
      </dialog>
    </div>,
    root
  );
}
