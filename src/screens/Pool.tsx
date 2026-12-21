import { useState } from "react";
import { Avatar } from "../components/Avatar";
import { CampusMap } from "../components/CampusMap";
import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { ActionBar, Screen } from "../components/Screen";
import { darkCard, Heading, IconButton, Modal, muted, outline, Pill, primary, Progress, SearchField, title } from "../components/ui";
import { outlet, POOL_OUTLETS } from "../data/menu";
import { notify, poolBillFor, rupees, useAdda } from "../state/store";

const COMBO_PHOTO: Record<string, string> = { burger: "burger-fries", pizza: "pizza", biryani: "biryani" };
const soft = "text-sm text-[#d8dbe6]";

export function AddaCall() {
  const { s, set, nav, toast } = useAdda();
  const [searching, setSearching] = useState(false);
  const [search, setSearch] = useState("");
  const [reset, setReset] = useState(false);
  const places = POOL_OUTLETS.filter((o) => `${o.name} ${o.pool?.meal}`.toLowerCase().includes(search.trim().toLowerCase()));
  const name = outlet(s.restaurant)?.name;

  const join = () => {
    if (!s.members) set((p) => notify({ ...p, members: 1, tracking: 0, poolBill: null }, "You joined the midnight pool", `${name} · Hostel J Gate`, "pool"));
    nav.go("pool");
  };
  return (
    <Screen title="Swiggy College Adda" dark
      tools={<IconButton name="search" label="Search pools" pressed={searching} onClick={() => { setSearching(!searching); setSearch(""); }} className="bg-[#222b40]" />}
      footer={<ActionBar dark onClick={join} label={s.members ? `View pool (${s.members}/5)` : "Join Pool (1/5)"} note="5 people to lock · One restaurant · One rider · One drop · Split delivery fee" />}>
      <div className="space-y-4">
        <div className="relative isolate overflow-hidden rounded-[22px] bg-[#20263a] px-4 py-5 md:px-8 md:py-10">
          <Photo name="gate-night" alt="NIT Jamshedpur main gate at night" eager position="50% 35%" className="absolute! inset-y-0 right-0 -z-20 w-[72%] md:w-[60%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#101522] from-30% via-[#101522a8] via-62% to-transparent" />
          <Pill><Icon name="moon" size={13} /> 11:30 PM</Pill>
          <h2 className="type-hero mt-2 md:text-[38px]">Adda Call</h2>
          <p className="mt-1 text-base font-semibold text-[#ffd19d]">(Midnight Drop)</p>
          <p className="mt-2 text-sm">Aaj bahar ka khana kaun khayega?</p>
        </div>
        <Heading title="Kya Khaun Picks for Hostel J" />
        {searching && <SearchField dark autoFocus value={search} onChange={setSearch} placeholder="Search restaurants or meals" />}
        <div role="radiogroup" aria-label="Choose a restaurant" className="grid gap-2.5 lg:grid-cols-3">
          {places.map((o) => {
            const on = s.restaurant === o.id;
            return (
              <label key={o.id} className={`flex items-center gap-3 p-2.5 transition-colors ${darkCard} ${on ? "border-[#ff9b4d]! bg-[#35251f]!" : ""} ${s.members ? "cursor-default!" : ""}`}>
                <Photo name={COMBO_PHOTO[o.id] ?? o.photo} alt={o.pool!.meal} className="size-[65px] shrink-0 rounded-[13px]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-extrabold">{o.name}</span>
                  <span className="block text-sm text-[#e1dbe0]">{o.pool!.meal}</span>
                  <span className="text-sm font-bold text-[#ffd187]">★ {o.rating} · {rupees(o.pool!.price)}/person</span>
                </span>
                <input type="radio" name="restaurant" aria-label={o.name} checked={on} disabled={s.members > 0} onChange={() => set((p) => ({ ...p, restaurant: o.id }))} className="mr-2 size-5 shrink-0 accent-ember" />
              </label>
            );
          })}
          {!places.length && <p className="text-sm">No restaurants match your search.</p>}
        </div>
        {s.members > 0 && <button className={`${outline} w-full text-[#ffd19d]`} onClick={() => setReset(true)}>Start a new pool</button>}
      </div>
      <Modal open={reset} onClose={() => setReset(false)} heading="Start a new pool?">
        <p className={`${muted} mt-1 mb-3`}>This resets the active pool and its tracking. Confirmed orders stay in your history.</p>
        <button className={`${primary} w-full`} onClick={() => { set((p) => ({ ...p, members: 0, tracking: 0, poolBill: null })); setReset(false); toast("New pool ready"); }}>Start new pool</button>
      </Modal>
    </Screen>
  );
}

export function PoolRoom() {
  const { s, nav, joinPool } = useAdda();
  const place = outlet(s.restaurant)?.pool ? outlet(s.restaurant)! : POOL_OUTLETS[0];
  if (!s.members) {
    return (
      <Screen title="Midnight Pool" dark width="narrow" footer={<ActionBar dark label="Find a pool" onClick={() => nav.replace("adda")} />}>
        <div className={`${darkCard} p-5 text-center`}><h2 className="type-hero">No active pool</h2><p className={`${soft} mt-1`}>Pick a restaurant and join tonight’s Adda Call.</p></div>
      </Screen>
    );
  }
  const locked = s.members >= 5;
  const bill = s.poolBill ?? poolBillFor(s);
  const rows: [string, string][] = [
    ["Total people", "5"], ["Total order", rupees(bill.price * 5)], ["Delivery fee", "₹49"],
    ["Delivery fee split", bill.fee ? "₹10 each" : "Free with your pass"],
    ...(bill.off ? [["Biryani Blues perk", `−${rupees(bill.off)}`] as [string, string]] : []),
    ["Your payment", rupees(bill.total)],
  ];
  return (
    <Screen title="Midnight Pool" dark footer={<ActionBar dark label={locked ? "Track Order" : "Simulate student joining"} onClick={() => (locked ? nav.go("track") : joinPool())} />}>
      <div className="space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6 lg:space-y-0">
        <div className="space-y-4">
          <div className={`${darkCard} px-4 py-5 text-center`}>
            {locked
              ? <div className="mx-auto mb-3 grid size-[64px] animate-pop place-items-center rounded-full bg-[#b9edc8] text-[#174d30]"><Icon name="check" size={35} /></div>
              : <div className="mx-auto mb-3 grid size-13 place-items-center rounded-full bg-[#3d2e2c] text-[#ffb87a]"><Icon name="users" size={26} /></div>}
            <h2 className="type-hero" role="status">{locked ? "Batch Locked!" : "Your midnight squad"}</h2>
            <p className={`${soft} mt-1`}>{locked ? "Your Adda order is confirmed" : "Share the drop, split the delivery fee."}</p>
          </div>
          <div className={`${darkCard} flex items-center gap-3 p-3`}>
            <Photo name={COMBO_PHOTO[place.id] ?? place.photo} alt={place.pool!.meal} className="size-16 rounded-xl" />
            <div><p className="font-extrabold">{place.name}</p><p className={soft}>{place.pool!.meal}</p><p className="text-sm font-extrabold text-[#ffc284]">{rupees(place.pool!.price)} per person</p></div>
          </div>
        </div>
        <div className="space-y-4">
          <div className={`${darkCard} space-y-3 p-4`}>
            <div className="flex justify-between text-sm font-extrabold"><span>Pool participants</span><span>{s.members}/5 joined</span></div>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4].map((n) => n < s.members
                ? <span key={n} className="animate-pop"><Avatar n={n} size={40} /></span>
                : <span key={n} className="grid size-10 place-items-center rounded-full border border-dashed border-[#778199] text-[#d8dbe6]"><Icon name="plus" size={17} /></span>)}
            </div>
            <Progress value={s.members * 20} dark />
            {!locked && <p className={soft}>Simulate a classmate joining to fill the five seats.</p>}
          </div>
          {locked && (
            <>
              <div className={`${darkCard} space-y-2 p-4 text-sm`}>
                {rows.map(([k, v], i) => <div key={k} className={`flex justify-between gap-2 ${i === rows.length - 1 ? "border-t border-[#434b60] pt-2 font-extrabold text-[#ffc284]" : ""}`}><span>{k}</span><span>{v}</span></div>)}
              </div>
              <div className={`${darkCard} flex gap-2 p-3 text-sm`}><Icon name="pin" /><span><strong>Hostel J Gate</strong><br />ETA 12:05 AM – 12:15 AM</span></div>
            </>
          )}
        </div>
      </div>
    </Screen>
  );
}

const TRACK = [
  { step: "Picked Up", head: "Order picked up", eta: "Rider leaving the restaurant" },
  { step: "On the Way", head: "On the way to Hostel J!", eta: "Arriving in 8 mins" },
  { step: "Arriving", head: "Almost at the gate", eta: "Arriving in 2 mins" },
  { step: "Delivered", head: "Delivered to Hostel J Gate!", eta: "Ready for your squad" },
];

export function Track({ community }: { community: boolean }) {
  const { s, set, nav, toast, squad, setSquad } = useAdda();
  const [call, setCall] = useState<"" | "ask" | "done">("");
  const stage = community ? squad : s.tracking;
  const done = stage === 3;

  const next = () => {
    if (community) return setSquad(Math.min(squad + 1, 3));
    const to = stage + 1;
    set((p) => notify({ ...p, tracking: to, deliveries: p.deliveries + (to === 3 ? 1 : 0) },
      to === 3 ? "Delivered to Hostel J Gate" : "Your delivery status changed",
      to === 3 ? "Your campus batch journey is complete." : "Open live tracking for the latest ETA.", to === 3 ? "success" : "track"));
    if (to === 3) toast("Delivered to Hostel J Gate");
  };
  const [label, action]: [string, () => void] = !done ? ["Simulate next delivery update", next]
    : community ? ["Back to Community", () => nav.reset("chat")] : ["See Campus Journey", () => nav.go("success")];

  return (
    <Screen title="Adda Call – Midnight Drop" dark footer={<ActionBar dark label={label} onClick={action} />}>
      <div className="space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6 lg:space-y-0">
        <div className="space-y-4">
          <CampusMap stage={stage} />
          <div className={`${darkCard} flex items-center gap-2.5 p-3`}>
            <Avatar n={2} size={44} />
            <div className="min-w-0 flex-1 text-sm"><b>Rohan · ★ 4.8 · Bike</b><p className="text-[#d8dbe6]">Hostel J Batch Order (5/5 people)</p></div>
            <IconButton name="phone" label="Call Rohan" onClick={() => setCall("ask")} className="bg-[#ffac66] text-midnight" />
          </div>
        </div>
        <div className="space-y-4">
          <div className={`${darkCard} space-y-3 p-4`}>
            <Pill>{done ? "DELIVERED" : "CAMPUS BATCH TRACKING"}</Pill>
            <div role="status"><h2 className={title}>{TRACK[stage].head}</h2><p className="mt-1 text-sm font-bold text-[#ffc284]">{TRACK[stage].eta}</p></div>
            <ol className="space-y-2">
              {TRACK.map(({ step }, i) => (
                <li key={step} className="flex items-center gap-2 text-sm">
                  <span className={`grid size-6 place-items-center rounded-full transition-colors ${i <= stage ? "bg-ember text-midnight" : "bg-[#38425a] text-white"}`}>{i < stage || done ? <Icon name="check" size={14} /> : i + 1}</span>
                  <span className={i === stage ? "font-extrabold text-white" : "text-[#d8dbe6]"}>{step}</span>
                  {i === stage && <span className="ml-auto text-[#ffc284]">{done ? "Complete" : "Current"}</span>}
                </li>
              ))}
            </ol>
          </div>
          <div className={`${darkCard} space-y-1 p-3 text-sm`}>
            <p>Your share of delivery fee: <b>{!community && s.poolBill?.fee === 0 ? "Free" : "₹10"}</b></p><p>Delivery at Hostel J Gate</p>
          </div>
        </div>
      </div>
      <Modal open={!!call} onClose={() => setCall("")} heading={call === "done" ? "Demo call ended" : "Contact Rohan"}>
        <p className={`${muted} mt-1 mb-3`}>{call === "done" ? "This call was simulated; no phone call was made." : "Rohan is assigned to the Hostel J batch. Contact is simulated in this prototype."}</p>
        <button className={`${primary} w-full`} onClick={() => setCall(call === "ask" ? "done" : "")}>{call === "done" ? "Done" : "Simulate call"}</button>
      </Modal>
    </Screen>
  );
}
