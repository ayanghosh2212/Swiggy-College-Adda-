import { useMemo } from "react";
import { Icon } from "../components/Icon";
import { DishTile } from "../components/Dish";
import { OutletCard, outletPath } from "../components/OutletCard";
import { Photo } from "../components/Photo";
import { Screen } from "../components/Screen";
import { card, Heading, Pill } from "../components/ui";
import { COUPONS } from "../data/coupons";
import { CRAVINGS, dish, outlet, OUTLETS, photoOf, searchFood } from "../data/menu";
import { rupees, useAdda } from "../state/store";

const POPULAR = ["biryani", "rasoi", "canteen", "dosa", "wok", "pizza", "burger", "sweets"];
const TRENDING = ["maggi", "masala-dosa", "momos", "brownie", "roll", "margherita", "chai", "rajma"];

function Results({ query }: { query: string }) {
  const { nav, openDish } = useAdda();
  const { outlets, dishes } = useMemo(() => searchFood(query), [query]);
  const rows = [
    ...outlets.map((o) => ({ id: `o-${o.id}`, name: o.name, desc: `Restaurant · ${o.cuisine}`, image: o.photo, open: () => nav.go(outletPath(o.id)) })),
    ...dishes.map((d) => ({ id: d.id, name: d.name, desc: `${rupees(d.price)} · ${d.time}`, image: photoOf(d), open: () => openDish(d.id) })),
  ];
  return (
    <section className="space-y-2">
      <Heading title={rows.length === 1 ? "1 result" : `${rows.length} results`} />
      {!rows.length && (
        <div className={`${card} space-y-1 p-5 text-sm`}>
          <p className="font-semibold">No dishes or restaurants match “{query.trim()}”.</p>
          <p className="text-muted">Try a dish like biryani, momos or dosa.</p>
        </div>
      )}
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <button key={r.id} onClick={r.open} className={`${card} flex min-h-14 w-full items-center gap-3 p-2.5 text-left`}>
            <Photo name={r.image} className="size-14 shrink-0 rounded-lg" />
            <span className="min-w-0 flex-1 text-sm"><strong>{r.name}</strong><span className="block text-muted">{r.desc}</span></span>
            <Icon name="chevron" size={16} />
          </button>
        ))}
      </div>
    </section>
  );
}

function CollegeAdda({ className = "" }: { className?: string }) {
  const { nav } = useAdda();
  return (
    <button onClick={() => nav.reset("home")} className={`relative isolate flex min-h-[77px] w-full items-center gap-3 overflow-hidden rounded-[19px] bg-midnight px-3.5 py-2.5 text-left text-white shadow-[0_5px_16px_#10152232] ${className}`}>
      <span aria-hidden="true" className="absolute right-8 -z-10 size-28 rounded-full border-[16px] border-[#283149]" />
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ember text-midnight"><Icon name="cap" size={24} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg leading-tight font-extrabold">College Adda</span>
        <span className="mt-0.5 block text-sm text-[#ece8f2]">Your campus food club</span>
      </span>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-midnight"><Icon name="arrow" size={18} /></span>
    </button>
  );
}

const rail = "no-scrollbar -mx-3.5 flex snap-x scroll-px-3.5 overflow-x-auto px-3.5";

export default function Swiggy() {
  const { nav, query, s, set, toast, one } = useAdda();
  return (
    <Screen title="Swiggy Home" brand="swiggy" width="wide" cartBar footer={
      <div className="shrink-0 border-t border-[#ece5da] bg-cream px-3.5 pt-2.5 pb-[max(11px,env(safe-area-inset-bottom))] lg:hidden"><CollegeAdda /></div>
    }>
      {query.trim() ? <Results query={query} /> : (
        <div className="space-y-4 lg:space-y-9">
          <div className="grid gap-4 lg:grid-cols-[1fr_340px] lg:gap-5">
            <div className="relative isolate min-h-[192px] overflow-hidden rounded-[24px] bg-[#652916] p-4 text-white shadow-[0_8px_20px_#542d1824] md:min-h-[260px] md:p-7 lg:min-h-[340px] lg:p-10">
              <Photo name="feast" eager position="72% 55%" className="absolute! inset-0 -z-20 size-full lg:left-1/3 lg:w-2/3" />
              <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#3d1a10] via-[#3d1a10eb] via-42% to-[#3d1a1015] lg:via-[#3d1a10] lg:via-36%" />
              <Pill className="bg-[#ffdcab]">DELIVERED TO CAMPUS</Pill>
              <h2 className="type-hero mt-2 max-w-[205px] md:max-w-none md:text-[38px] lg:mt-4 lg:text-[50px]">Good food.<br />Good mood.</h2>
              <p className="mt-1.5 max-w-[176px] text-sm leading-snug font-normal text-[#fff4e6] md:max-w-none md:text-base">Your cravings, sorted.</p>
              <button onClick={() => nav.go("explore")} className="mt-2 flex min-h-11 items-center gap-1.5 rounded-full bg-ember px-3 text-sm font-semibold text-[#281406] md:mt-4 md:px-5">
                Explore food <Icon name="arrow" size={16} />
              </button>
            </div>
            <div className="hidden grid-rows-[auto_1fr] gap-5 lg:grid">
              <CollegeAdda className="min-h-[104px]" />
              <button onClick={() => nav.go("adda")} className="zoom-photo relative isolate flex flex-col justify-end overflow-hidden rounded-[20px] bg-midnight p-5 text-left text-white">
                <Photo name="gate-night" alt="NIT Jamshedpur main gate at night" className="absolute! inset-0 -z-20" />
                <span className="absolute inset-0 -z-10 bg-linear-to-t from-[#101522] via-[#101522b0] to-[#10152220]" />
                <span className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[.06em] text-[#ffd183]"><Icon name="moon" size={14} /> MIDNIGHT DROP · 11:30 PM</span>
                <span className="mt-1 text-[23px] leading-none font-extrabold tracking-tight">Adda Call</span>
                <span className="mt-1.5 text-sm">Five hostelmates, one drop, split fee.</span>
              </button>
            </div>
          </div>

          <section>
            <Heading title="What’s on your mind?" />
            {/* Four across on phones, as in Figma; the rest are a swipe away. */}
            <div className={`${rail} gap-1.5 md:mx-0 md:grid md:grid-cols-6 md:gap-y-3 md:overflow-visible md:px-0 lg:grid-cols-9 lg:pt-2`}>
              {CRAVINGS.map((c) => (
                <button key={c.name} onClick={() => nav.go(`explore/${c.name}`)}
                  className="zoom-photo flex w-[calc((100%-18px)/4)] shrink-0 snap-start flex-col items-center gap-1.5 rounded-2xl py-1 text-sm font-bold md:w-auto">
                  <Photo name={c.image} eager className="aspect-square w-full max-w-[68px] rounded-full border-2 border-[#ffdbac] lg:max-w-[96px]" />
                  <span className="whitespace-nowrap">{c.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <Heading title="Popular near you" action={`All ${OUTLETS.length} outlets`} onClick={() => nav.go("explore/outlets")} />
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 lg:gap-5">
              {POPULAR.map((id, i) => <OutletCard key={id} place={outlet(id)!} className={i > 1 ? "max-md:hidden" : ""} />)}
            </div>
          </section>

          <section>
            <Heading title="Student offers" action="See all" onClick={() => nav.go("offers")} />
            <div className={`${rail} gap-2.5 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:px-0`}>
              {COUPONS.filter((c) => !c.one || one).slice(0, 3).map((c) => {
                const on = s.coupon === c.code;
                return (
                  <button key={c.code} aria-pressed={on}
                    onClick={() => { set((p) => ({ ...p, coupon: on ? "" : c.code })); toast(on ? `${c.code} removed` : `${c.code} saved for your basket`); }}
                    className="flex w-[262px] shrink-0 snap-start items-center gap-3 rounded-[20px] border border-[#f7d4b5] bg-[#ffead7] p-3 text-left lg:w-auto lg:p-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-[#bd460d] text-white"><Icon name={on ? "check" : "percent"} size={21} /></span>
                    <span className="min-w-0 text-sm"><strong className="block text-[15px] leading-tight">{c.title}</strong><span className="block text-[#573d30]">{c.text}</span>
                      <span className="block font-semibold text-rust">{on ? `${c.code} saved` : `Use ${c.code}`}</span></span>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <Heading title="Trending on campus" action="See all" onClick={() => nav.go("explore")} />
            <div className={`${rail} gap-2.5 pb-1 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:px-0`}>
              {TRENDING.map((id) => <DishTile key={id} item={dish(id)!} />)}
            </div>
          </section>

          <footer className="border-t border-line pt-4 pb-2 text-sm text-muted md:flex md:items-center md:justify-between">
            <p>Swiggy Hostel Adda is a student concept project, not an official Swiggy service.</p>
            <button onClick={() => nav.go("credits")} className="min-h-11 font-semibold text-rust">Photo credits</button>
          </footer>
        </div>
      )}
    </Screen>
  );
}
