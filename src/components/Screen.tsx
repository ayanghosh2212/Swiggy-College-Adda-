import { useEffect, useRef, type ReactNode } from "react";
import { rupees, useAdda } from "../state/store";
import { Avatar } from "./Avatar";
import { Icon } from "./Icon";
import { Logo, Mark } from "./Logo";
import { IconButton, primary, SearchField } from "./ui";

const TABS = [
  { to: "home", icon: "home", label: "Arena" },
  { to: "rasoi", icon: "pot", label: "Maa Ki Rasoi" },
  { to: "leaders", icon: "trophy", label: "Leaderboard" },
  { to: "chat", icon: "chat", label: "Community" },
];

const DESKTOP_NAV = [
  { to: "swiggy", label: "Home" },
  { to: "explore", label: "Food" },
  { to: "home", label: "College Adda" },
  { to: "adda", label: "Adda Call" },
  { to: "chat", label: "Community" },
];

const WIDTH = { wide: "lg:max-w-[1200px]", mid: "lg:max-w-[960px]", narrow: "lg:max-w-[640px]" };
const round = (dark: boolean) => (dark ? "bg-[#222b40]" : "border border-[#e8dfd1] bg-white");

const scrollMemory = new Map<string, number>();

type Props = {
  title: string;
  children: ReactNode;
  dark?: boolean;
  width?: keyof typeof WIDTH;
  /** Buttons next to the title on inner screens. */
  tools?: ReactNode;
  footer?: ReactNode;
  /** Bottom tab bar on phones. */
  tabs?: boolean;
  /** Brand header instead of a back button. */
  brand?: "swiggy" | "adda";
  cartBar?: boolean;
};

export function Screen({ title, children, dark = false, width = "mid", tools, footer, tabs = false, brand, cartBar = false }: Props) {
  const { nav, s, count, bill, pickDrop, query, setQuery } = useAdda();
  const main = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = main.current;
    if (nav.restored) el?.scrollTo({ top: scrollMemory.get(nav.path) ?? 0 });
    heading.current?.focus({ preventScroll: true });
    document.title = `${title} · Swiggy Hostel Adda`;
    // Runs once per screen: App gives each path its own key.
  }, []);

  const frame = `mx-auto w-full ${WIDTH[width]}`;
  const bell = (
    <div className="relative">
      <IconButton name="bell" label={s.unread ? "Notifications, new updates" : "Notifications"} onClick={() => nav.go("notifications")} className={round(dark)} />
      {s.unread && <span className="pointer-events-none absolute top-[8px] right-[9px] size-[8px] rounded-full border border-white bg-[#d85819]" />}
    </div>
  );
  const profile = (
    <button aria-label="Aarav's profile" onClick={() => nav.go("profile")} className="grid size-11 place-items-center rounded-full"><Avatar size={40} /></button>
  );

  return (
    <div className={`flex h-full flex-col overflow-hidden ${dark ? "bg-midnight text-white" : "bg-cream text-ink"}`}>
      {/* Phone and tablet header, as drawn in Figma */}
      <header className={`z-20 shrink-0 border-b px-3.5 pt-[env(safe-area-inset-top)] lg:hidden ${dark ? "border-[#343b4c] bg-midnight" : "border-[#eee8de] bg-cream"}`}>
        <div className="flex min-h-[62px] items-center justify-between gap-1.5">
          {brand ? (
            <>
              <Logo campus={brand === "adda"} />
              <div className="flex items-center gap-1">
                {brand === "adda" && <IconButton name="home" label="Return to Swiggy Home" onClick={() => nav.reset("swiggy")} className={round(dark)} />}
                {bell}{profile}
              </div>
            </>
          ) : (
            <>
              <IconButton name="back" label="Go back" onClick={nav.back} className={round(dark)} />
              <p className="min-w-0 flex-1 truncate pl-1 font-display text-[18px] leading-tight font-extrabold tracking-tight">{title}</p>
              {tools}
            </>
          )}
        </div>
      </header>

      {/* Desktop header */}
      <header className={`z-20 hidden shrink-0 border-b lg:block ${dark ? "border-[#343b4c] bg-midnight" : "border-[#eee8de] bg-cream"}`}>
        <div className="mx-auto flex min-h-[74px] max-w-[1200px] items-center gap-5 px-6">
          <button onClick={() => nav.reset("swiggy")} aria-label="Swiggy Hostel Adda home" className="flex items-center gap-2.5 rounded-xl text-left">
            <Mark />
            <span className={`text-[21px] leading-none font-extrabold tracking-tight ${dark ? "text-white" : "text-[#b34008]"}`}>Swiggy
              <span className={`mt-1 block text-[12px] font-semibold tracking-normal ${dark ? "text-[#ffc284]" : "text-ink"}`}>Hostel Adda</span>
            </span>
          </button>
          <button onClick={() => pickDrop(true)} className="flex min-h-11 max-w-[190px] min-w-0 items-center gap-1 rounded-lg text-sm font-semibold">
            <Icon name="pin" size={16} /><span className="truncate">{s.drop.hostel} {s.drop.point}</span><Icon name="down" size={14} />
          </button>
          <nav aria-label="Main navigation" className="ml-auto flex gap-1">
            {DESKTOP_NAV.map(({ to, label }) => {
              const on = nav.screen === to;
              return (
                <button key={to} aria-current={on ? "page" : undefined} onClick={() => nav.reset(to)}
                  className={`min-h-11 rounded-full px-3 text-sm font-semibold ${on ? (dark ? "bg-[#35251f] text-[#ffc284]" : "bg-[#ffe7ce] text-rust") : ""}`}>{label}</button>
              );
            })}
          </nav>
          <div className="flex items-center gap-1">
            <IconButton name="search" label="Search food" onClick={() => nav.reset("explore")} className={round(dark)} />
            <div className="relative">
              <IconButton name="bag" label={`Basket, ${count} items`} onClick={() => nav.go("basket")} className={round(dark)} />
              {count > 0 && <span key={count} className="pointer-events-none absolute -top-1 -right-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-ember px-1 text-[12px] font-bold text-midnight">{count}</span>}
            </div>
            {bell}{profile}
          </div>
        </div>
      </header>

      <main ref={main} onScroll={(e) => scrollMemory.set(nav.path, e.currentTarget.scrollTop)} className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain lg:[scrollbar-gutter:stable_both-edges] lg:[scrollbar-width:thin]">
        <div className={`${frame} animate-enter px-3.5 py-3.5 md:px-6 lg:py-7`}>
          <h1 ref={heading} tabIndex={-1} className={brand ? "sr-only" : "outline-none max-lg:sr-only"}>
            {!brand && (
              <span className="mb-5 flex items-center gap-2">
                <span className="hidden lg:block"><IconButton name="back" label="Go back" onClick={nav.back} className={round(dark)} /></span>
                <span className="flex-1 text-[24px] font-bold tracking-tight">{title}</span>
                <span className="hidden items-center gap-1 lg:flex">{tools}</span>
              </span>
            )}
            {brand && title}
          </h1>
          {brand === "swiggy" && (
            <SearchField value={query} onChange={setQuery} placeholder="Search for biryani, pizza & more" className="mb-4 lg:mb-6 lg:min-h-14" />
          )}
          {children}
        </div>
      </main>

      {cartBar && count > 0 && (
        <div className="shrink-0 px-3.5 pb-2 lg:hidden">
          <button onClick={() => nav.go("basket")} className="flex min-h-13 w-full animate-rise items-center justify-between rounded-[15px] bg-leaf px-4 text-sm font-semibold text-white shadow-[0_5px_16px_#10152232]">
            <span><span key={count} className="inline-block animate-tick">{count}</span> {count === 1 ? "item" : "items"} · {rupees(bill.items)}</span>
            <span className="flex items-center gap-1.5">View basket <Icon name="arrow" size={17} /></span>
          </button>
        </div>
      )}
      {footer}
      {tabs && (
        <nav aria-label="College Adda" className="z-20 grid shrink-0 grid-cols-4 border-t border-[#eae2d6] bg-[#fffdf9] px-1.5 pt-1 pb-[max(5px,env(safe-area-inset-bottom))] lg:hidden">
          {TABS.map(({ to, icon, label }) => {
            const on = nav.screen === to;
            return (
              <button key={to} aria-current={on ? "page" : undefined} onClick={() => nav.reset(to)}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 rounded-xl text-center text-[12px] leading-[1.2] font-medium tracking-tight min-[390px]:text-[13px] ${on ? "text-rust" : "text-[#5f5a53]"}`}>
                <span className={`grid h-6 w-10 place-items-center rounded-full transition-colors ${on ? "bg-[#ffe7ce]" : ""}`}><Icon name={icon} size={18} /></span>
                {label}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}

/** Sticky primary action at the bottom of a screen. */
export function ActionBar({ label, onClick, note, disabled = false, dark = false, className = "" }: {
  label: ReactNode; onClick: () => void; note?: string; disabled?: boolean; dark?: boolean; className?: string;
}) {
  return (
    <div className={`shrink-0 border-t px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] ${dark ? "border-[#333c50] bg-midnight" : "border-[#ece5da] bg-cream"} ${className}`}>
      <div className="mx-auto md:max-w-[440px]">
        <button className={`${primary} w-full`} onClick={onClick} disabled={disabled}>{label}<Icon name="arrow" size={17} /></button>
        {note && <p className={`mt-2 text-center text-sm ${dark ? "text-[#d5d9e4]" : "text-[#5f5a53]"}`}>{note}</p>}
      </div>
    </div>
  );
}
