import { useMemo, useState } from "react";
import { DishCard } from "../components/Dish";
import { Icon } from "../components/Icon";
import { OutletCard } from "../components/OutletCard";
import { Screen } from "../components/Screen";
import { card, Chips, outline, SearchField } from "../components/ui";
import { CRAVINGS, searchFood } from "../data/menu";
import { useAdda } from "../state/store";

const SORTS = ["Recommended", "Price: low to high", "Price: high to low", "Top rated", "Fastest"];
const FILTERS = ["Pure veg", "Under ₹100", "Rated 4.5+", "Within 15 mins", "Favourites"];
const FOR_OUTLETS = ["Rated 4.5+", "Within 15 mins"];

const minutes = (time: string) => Number(time.match(/\d+/)?.[0] ?? 99);

export default function Explore() {
  const { nav, s, query, setQuery } = useAdda();
  const outlets = nav.param === "outlets";
  const craving = outlets ? "" : nav.param;
  const [sort, setSort] = useState(SORTS[0]);
  const [filters, setFilters] = useState<string[]>([]);
  const on = (f: string) => filters.includes(f);

  const found = useMemo(() => searchFood(query), [query]);
  const dishes = found.dishes
    .filter((d) => (!craving || d.craving === craving)
      && (!on("Pure veg") || d.veg)
      && (!on("Under ₹100") || d.price < 100)
      && (!on("Rated 4.5+") || Number(d.rating) >= 4.5)
      && (!on("Within 15 mins") || minutes(d.time) <= 15)
      && (!on("Favourites") || s.favorites.includes(d.id)))
    .sort((a, b) => {
      if (sort === SORTS[1]) return a.price - b.price;
      if (sort === SORTS[2]) return b.price - a.price;
      if (sort === SORTS[3]) return Number(b.rating) - Number(a.rating);
      if (sort === SORTS[4]) return minutes(a.time) - minutes(b.time);
      return 0;
    });
  const places = found.outlets
    .filter((o) => (!on("Rated 4.5+") || Number(o.rating) >= 4.5) && (!on("Within 15 mins") || o.minutes <= 15))
    .sort((a, b) => (sort === SORTS[3] ? Number(b.rating) - Number(a.rating) : sort === SORTS[4] ? a.minutes - b.minutes : 0));
  const total = outlets ? places.length : dishes.length;
  const noun = outlets ? "outlet" : "dish";
  const clear = () => { setFilters([]); setQuery(""); setSort(SORTS[0]); };

  return (
    <Screen title={craving || (outlets ? "Campus outlets" : "Explore food")} width="wide" cartBar>
      <div className="space-y-3 lg:space-y-4">
        <SearchField value={query} onChange={setQuery} placeholder={outlets ? "Search restaurants or cuisines" : "Search for a dish"} />
        <div role="group" aria-label="Browse by" className="grid grid-cols-2 rounded-[15px] bg-[#f1eae0] p-1 md:max-w-[340px]">
          {["Dishes", "Restaurants"].map((tab) => {
            const active = (tab === "Restaurants") === outlets;
            return (
              <button key={tab} aria-pressed={active} onClick={() => nav.replace(tab === "Dishes" ? "explore" : "explore/outlets")}
                className={`min-h-10 rounded-[12px] text-sm font-semibold ${active ? "bg-white text-ink shadow-sm" : "text-muted"}`}>{tab}</button>
            );
          })}
        </div>
        {!outlets && <Chips scroll label="Food categories" options={["All", ...CRAVINGS.map((c) => c.name)]} value={craving || "All"} onChange={(c) => nav.replace(c === "All" ? "explore" : `explore/${c}`)} />}
        <div className="no-scrollbar -mx-3.5 flex items-center gap-1.5 overflow-x-auto px-3.5 py-0.5 lg:mx-0 lg:px-0">
          <label className="flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#e7e0d5] bg-white pr-2 pl-3 text-sm font-semibold">
            <Icon name="filter" size={16} />
            <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent">
              {SORTS.filter((o) => !outlets || !o.startsWith("Price")).map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          {FILTERS.filter((f) => !outlets || FOR_OUTLETS.includes(f)).map((f) => (
            <button key={f} aria-pressed={on(f)} onClick={() => setFilters((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]))}
              className={`flex min-h-10 shrink-0 items-center gap-1 rounded-full border px-3 text-sm font-semibold ${on(f) ? "border-[#ed8b42] bg-[#ffe3c6] text-rust" : "border-[#e7e0d5] bg-white text-[#47413a]"}`}>
              {f}{on(f) && <Icon name="close" size={13} />}
            </button>
          ))}
        </div>
        <p className="text-sm font-semibold text-muted" role="status">{total} {total === 1 ? noun : outlets ? "outlets" : "dishes"} delivering to {s.drop.hostel}</p>
        {!total && (
          <div className={`${card} space-y-3 p-6 text-center text-sm`}>
            <p className="font-semibold">Nothing matches those choices.</p>
            <button onClick={clear} className={`${outline} mx-auto text-rust`}>Clear search and filters</button>
          </div>
        )}
        {outlets
          ? <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">{places.map((o) => <OutletCard key={o.id} place={o} detail />)}</div>
          : <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">{dishes.map((d) => <DishCard key={d.id} item={d} showOutlet />)}</div>}
      </div>
    </Screen>
  );
}
