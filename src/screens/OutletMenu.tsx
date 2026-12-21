import { useState } from "react";
import { DishCard } from "../components/Dish";
import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { ActionBar, Screen } from "../components/Screen";
import { card, Chips, Heading, IconButton, outline, Pill, primary, SearchField } from "../components/ui";
import { DISHES } from "../data/menu";
import type { Outlet } from "../data/types";
import { rupees, useAdda } from "../state/store";

function BasketPreview() {
  const { lines, bill, count, nav } = useAdda();
  return (
    <aside className={`${card} sticky top-0 hidden p-4 lg:block`} aria-label="Basket preview">
      <h2 className="text-lg font-semibold">Your basket</h2>
      {count ? (
        <>
          <ul className="mt-2 max-h-[38vh] divide-y divide-line overflow-y-auto text-sm">
            {lines.map(({ dish, n }) => <li key={dish.id} className="flex justify-between gap-3 py-2.5"><span>{n} × {dish.name}</span><b>{rupees(n * dish.price)}</b></li>)}
          </ul>
          <p className="flex justify-between border-t border-line pt-3 text-sm font-semibold"><span>Item total</span><span>{rupees(bill.items)}</span></p>
          <button className={`${primary} mt-3 w-full`} onClick={() => nav.go("basket")}>View basket <Icon name="arrow" size={17} /></button>
        </>
      ) : <p className="mt-1 text-sm text-muted">Add a dish and it shows up here.</p>}
    </aside>
  );
}

function PoolStrip({ place }: { place: Outlet }) {
  const { s, set, nav } = useAdda();
  if (place.id !== "canteen" && !place.pool) return null;
  let head = "Hostel J Night Pool · 11:30 PM";
  let text = "5 people to lock · split the delivery fee";
  if (place.pool) {
    head = "Pool it with your hostel";
    text = `${place.pool.meal} · ${rupees(place.pool.price)}/person`;
  } else if (s.members) {
    head = `Hostel J Night Pool · ${s.members}/5 joined`;
    text = s.members < 5 ? `${5 - s.members} more needed to lock` : "Batch locked";
  }
  const open = () => {
    if (place.pool && !s.members) set((p) => ({ ...p, restaurant: place.id }));
    nav.go("adda");
  };
  return (
    <button onClick={open} className="flex min-h-14 w-full items-center justify-between gap-2 rounded-[16px] bg-[#fff0db] px-3.5 py-2 text-left text-[#6f350e]">
      <span className="text-sm"><strong>{head}</strong><span className="block">{text}</span></span><Icon name="arrow" size={19} />
    </button>
  );
}

export default function OutletMenu({ place }: { place: Outlet }) {
  const { nav, s, count, bill } = useAdda();
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const [favs, setFavs] = useState(false);
  const [veg, setVeg] = useState(false);

  const menu = DISHES.filter((d) => d.outlet === place.id);
  const cats = [...new Set(menu.map((d) => d.cat))];
  const list = menu.filter((d) => (cat === "All" || d.cat === cat) && (!veg || d.veg) && (!favs || s.favorites.includes(d.id))
    && `${d.name} ${d.description}`.toLowerCase().includes(search.trim().toLowerCase()));
  const night = place.id === "canteen";
  const rasoi = place.id === "rasoi";
  const grouped = cat === "All" && !night && !rasoi;
  const round = "border border-[#e8dfd1] bg-white";

  return (
    <Screen title={place.name} width="wide" tabs={rasoi || night}
      tools={<>
        <IconButton name="search" label="Search this menu" pressed={searching} onClick={() => { setSearching(!searching); setSearch(""); }} className={round} />
        <IconButton name="heart" label="Show favourites" pressed={favs} onClick={() => setFavs(!favs)} className={`${round} text-rust`} />
      </>}
      footer={<ActionBar className="lg:hidden" onClick={() => nav.go("basket")} label={`${night ? "View Midnight Basket" : "View Basket"}${count ? ` · ${count} · ${rupees(bill.items)}` : ""}`} />}>
      <div className="lg:grid lg:grid-cols-[1fr_320px] lg:items-start lg:gap-6">
        <div className="space-y-4">
          <div className="relative isolate overflow-hidden rounded-[21px] bg-midnight px-4 py-5 text-white md:px-8 md:py-10">
            <Photo name={place.photo} eager position="right center" className="absolute! inset-0 -z-20" />
            <div className={`absolute inset-0 -z-10 bg-linear-to-r to-transparent ${night ? "from-[#101522] via-[#101522b5]" : "from-[#3c2317] via-[#3c2317d9]"}`} />
            <Pill>{rasoi ? "MEALS FROM ₹79" : `OPEN ${place.hours.toUpperCase()}`}</Pill>
            <h2 className="type-hero mt-2 md:text-[34px]">{place.name}</h2>
            <p className="mt-1 max-w-[200px] text-sm md:max-w-[320px]">{place.blurb}</p>
          </div>
          <div className={`${card} flex flex-wrap gap-x-4 gap-y-1 p-3 text-sm font-semibold`}>
            <span className="flex items-center gap-1.5"><Icon name="clock" size={16} /> {night ? "Next drop: 12:00 AM" : `Ready in ${place.time}`}</span>
            <span className="flex items-center gap-1.5"><Icon name="pin" size={16} /> {s.drop.hostel} {s.drop.point}</span>
          </div>
          {searching && <SearchField autoFocus value={search} onChange={setSearch} placeholder={`Search ${place.name}`} />}
          {favs && <Pill>Showing your favourites</Pill>}
          {cats.length > 1 && <Chips scroll label="Menu sections" options={["All", ...cats]} value={cat} onChange={setCat} />}
          {rasoi
            ? <button onClick={() => nav.go("canteen")} className={`${outline} w-full text-rust`}>Looking for late-night snacks? <Icon name="moon" size={16} /></button>
            : <PoolStrip place={place} />}
          {!list.length && <div className={`${card} p-4 text-sm`}>No items match. Try another search or category.</div>}
          {(grouped ? cats : [""]).map((group, i) => {
            const items = group ? list.filter((d) => d.cat === group) : list;
            if (!items.length) return null;
            const fallback = rasoi ? "Homestyle Campus Meals" : cat !== "All" ? cat : "Student Midnight Favorites";
            return (
              <section key={group || "menu"}>
                <div className="flex items-center justify-between gap-2">
                  <Heading title={group || fallback} />
                  {i === 0 && menu.some((d) => !d.veg) && (
                    <label className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold">
                      <input type="checkbox" checked={veg} onChange={(e) => setVeg(e.target.checked)} className="size-4.5 accent-leaf" /> Veg only
                    </label>
                  )}
                </div>
                <div className="mt-2 grid gap-3 md:grid-cols-2">{items.map((d) => <DishCard key={d.id} item={d} />)}</div>
              </section>
            );
          })}
          {!list.length && veg && <button onClick={() => setVeg(false)} className="min-h-11 text-sm font-semibold text-rust">Show non-veg items too</button>}
        </div>
        <BasketPreview />
      </div>
    </Screen>
  );
}
