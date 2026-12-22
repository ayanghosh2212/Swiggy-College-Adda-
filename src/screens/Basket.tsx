import { useState } from "react";
import { AddButton, VegMark } from "../components/Dish";
import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { ActionBar, Screen } from "../components/Screen";
import { Banner, card, Heading, Modal, muted, Pill, primary } from "../components/ui";
import { COUPONS, DELIVERY_FEE, type Bill } from "../data/coupons";
import { DISHES, dish, OUTLETS, photoOf } from "../data/menu";
import { notify, rupees, useAdda, type Order } from "../state/store";

const PAY = [
  { id: "UPI at the gate", text: "Scan the rider’s QR when your order arrives" },
  { id: "Cash at the gate", text: "Keep change ready if you can" },
];

export function BillRows({ bill, count }: { bill: Bill; count: number }) {
  const row = "flex justify-between gap-3";
  return (
    <div className="space-y-2 text-sm">
      <p className={row}><span>Items ({count})</span><span>{rupees(bill.items)}</span></p>
      {bill.discount > 0 && <p className={`${row} font-semibold text-leaf`}><span>Coupon {bill.coupon}</span><span>−{rupees(bill.discount)}</span></p>}
      <p className={row}><span>Shared campus delivery</span><span>{bill.delivery ? rupees(bill.delivery) : <><s className="text-muted">{rupees(DELIVERY_FEE)}</s> <b className="text-leaf">FREE</b></>}</span></p>
      <p className={`${row} border-t border-line pt-2 text-base font-extrabold`}><span>Order total</span><span>{rupees(bill.total)}</span></p>
    </div>
  );
}

function CouponList({ onPick }: { onPick?: () => void }) {
  const { s, set, bill, one, toast, nav } = useAdda();
  return (
    <div className="space-y-2.5">
      {COUPONS.map((c) => {
        const on = s.coupon === c.code;
        const short = c.min - bill.items;
        const action = "min-h-11 rounded-xl px-2 text-sm font-extrabold text-rust";
        const toggle = () => {
          set((p) => ({ ...p, coupon: on ? "" : c.code }));
          toast(on ? `${c.code} removed` : `${c.code} saved for your basket`);
          if (!on) onPick?.();
        };
        return (
          <article key={c.code} className={`${card} flex items-center gap-3 p-3 ${on ? "border-[#ed8b42]! bg-[#fff8ef]!" : ""}`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff0dc] text-rust"><Icon name="percent" /></span>
            <div className="min-w-0 flex-1 text-sm">
              <h3 className="font-extrabold">{c.title}</h3>
              <p className="text-muted">{c.text}</p>
              <p className="font-semibold text-rust">{c.code}{bill.items > 0 && short > 0 ? ` · add ${rupees(short)} more` : ""}</p>
            </div>
            {c.one && !one
              ? <button onClick={() => { onPick?.(); nav.go("wallet"); }} className={action}>Unlock</button>
              : <button aria-label={`${on ? "Remove" : "Apply"} ${c.code}`} className={action} onClick={toggle}>{on ? "Remove" : "Apply"}</button>}
          </article>
        );
      })}
    </div>
  );
}

export function Offers() {
  return (
    <Screen title="Student offers" width="narrow" cartBar>
      <div className="space-y-4">
        <Banner label="Hostel savings" heading="Student offers" text="One offer per basket. The saving shows in your bill before you order." />
        <CouponList />
      </div>
    </Screen>
  );
}

function EmptyBasket() {
  const { nav } = useAdda();
  return (
    <Screen title="Your Basket" width="narrow">
      <div className={`${card} overflow-hidden text-center`}>
        <Photo name="outlet-canteen" alt="A food cart lit up at night" className="h-44 w-full lg:h-64" />
        <div className="space-y-3 p-5">
          <h2 className="text-lg font-bold">Your basket is empty.</h2>
          <p className={muted}>Dishes on campus start at {rupees(Math.min(...DISHES.map((d) => d.price)))}.</p>
          <button className={`${primary} w-full`} onClick={() => nav.go("explore")}>Browse the menu</button>
        </div>
      </div>
    </Screen>
  );
}

export default function Basket() {
  const { s, set, lines, count, bill, nav, pickDrop, one } = useAdda();
  const [coupons, setCoupons] = useState(false);
  if (!count) return <EmptyBasket />;

  const homes = OUTLETS.filter((o) => lines.some((l) => l.dish.outlet === o.id));
  const extras = ["chai", "gulab-jamun", "lassi", "fries"].map((id) => dish(id)!).filter((d) => !s.cart[d.id]).slice(0, 3);
  const saved = COUPONS.find((c) => c.code === s.coupon);
  const canteenOnly = homes.length === 1 && homes[0].id === "canteen";

  const place = () => {
    const id = Date.now().toString(36);
    const order: Order = {
      id, at: Date.now(), stage: 0, bill, drop: s.drop, pay: s.pay, total: bill.total,
      title: lines.map((l) => `${l.n}× ${l.dish.name}`).join(", "),
      lines: lines.map((l) => ({ id: l.dish.id, n: l.n })),
    };
    set((p) => notify({ ...p, cart: {}, coupon: "", orders: [order, ...p.orders] },
      "Campus basket confirmed", `Your demo order is headed for ${s.drop.hostel} ${s.drop.point}.`, `order/${id}`));
    nav.reset(`order/${id}`);
  };

  return (
    <Screen title={canteenOnly ? "Midnight Basket" : "Your Basket"}
      footer={<ActionBar className="lg:hidden" label={`Place demo order · ${rupees(bill.total)}`} onClick={place} note="No payment is collected in this demo." />}>
      <div className="space-y-4 lg:grid lg:grid-cols-[1fr_360px] lg:items-start lg:gap-6 lg:space-y-0">
        <div className="min-w-0 space-y-4">
          {homes.map((o) => (
            <section key={o.id} className={`${card} px-3 pt-3`}>
              <h2 className="flex items-center gap-2 text-sm font-bold"><Photo name={o.photo} className="size-9 rounded-lg" /> {o.name}</h2>
              <div className="divide-y divide-[#ede7df]">
                {lines.filter((l) => l.dish.outlet === o.id).map(({ dish: d, n }) => (
                  <div key={d.id} className="flex items-center gap-3 py-3">
                    <Photo name={photoOf(d)} alt={d.name} className="size-13 shrink-0 rounded-lg" />
                    <div className="min-w-0 flex-1 text-sm">
                      <strong className="flex items-start gap-1.5 leading-snug"><span className="mt-0.5 flex shrink-0"><VegMark veg={d.veg} /></span>{d.name}</strong>
                      <p className="mt-0.5 tabular-nums">{rupees(d.price * n)}</p>
                    </div>
                    <AddButton item={d} />
                  </div>
                ))}
              </div>
            </section>
          ))}
          {homes.length > 1 && <p className="rounded-xl bg-[#fff0db] p-3 text-sm font-semibold text-[#78360d]">{homes.length} outlets, one campus drop: a single delivery fee covers them all.</p>}
          <section>
            <Heading title="Goes well with it" />
            <div className="no-scrollbar -mx-3.5 flex gap-2.5 overflow-x-auto px-3.5 lg:mx-0 lg:grid lg:grid-cols-3 lg:px-0">
              {extras.map((d) => (
                <div key={d.id} className={`${card} flex w-[286px] shrink-0 items-center gap-2.5 p-2.5 lg:w-auto lg:flex-col lg:items-stretch`}>
                  <Photo name={photoOf(d)} alt={d.name} className="size-13 shrink-0 rounded-lg lg:h-28 lg:w-full" />
                  <p className="min-w-0 flex-1 text-sm"><b className="line-clamp-2 leading-snug">{d.name}</b>{rupees(d.price)}</p>
                  <AddButton item={d} />
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <section className={`${card} flex items-start gap-2.5 p-4 text-sm`}>
            <Icon name="pin" />
            <p className="min-w-0 flex-1"><b className="block">Deliver to {s.drop.hostel} {s.drop.point}</b>
              <span className="text-muted">{s.drop.room ? `Room ${s.drop.room}, ` : ""}NIT Jamshedpur · next campus drop</span>
              {s.drop.note && <span className="block text-muted wrap-anywhere">“{s.drop.note}”</span>}</p>
            <button onClick={() => pickDrop(true)} className="-my-2.5 min-h-11 font-semibold text-rust">Change</button>
          </section>
          <button onClick={() => setCoupons(true)} className={`${card} flex min-h-14 w-full items-center gap-2.5 p-4 text-left text-sm`}>
            <span className="text-rust"><Icon name="percent" /></span>
            <span className="flex-1">
              {bill.coupon ? <><b>{bill.coupon} applied</b><span className="block text-leaf">{bill.discount ? `You save ${rupees(bill.discount)}` : "Free delivery on this order"}</span></>
                : saved && saved.min > bill.items ? <><b>{saved.code} saved</b><span className="block text-muted">Add {rupees(saved.min - bill.items)} more to use it</span></>
                  : <b>Apply a student offer</b>}
            </span>
            <Icon name="chevron" size={17} />
          </button>
          <section className={`${card} p-4`}><BillRows bill={bill} count={count} />{one && bill.items >= 199 && <Pill className="mt-3">Swiggy One trial · free delivery</Pill>}</section>
          <fieldset className={`${card} p-4 text-sm`}>
            <legend className="float-left mb-1 w-full font-bold">Pay on delivery</legend>
            <div className="clear-both">
              {PAY.map((p) => (
                <label key={p.id} className="flex min-h-12 items-center gap-3 py-1.5">
                  <input type="radio" name="pay" checked={s.pay === p.id} onChange={() => set((x) => ({ ...x, pay: p.id }))} className="size-5 accent-[#b74910]" />
                  <span><b>{p.id}</b><span className="block text-muted">{p.text}</span></span>
                </label>
              ))}
              <p className="mt-1 border-t border-line pt-2 text-muted">Online payment is not set up in this demo.</p>
            </div>
          </fieldset>
          <button className={`${primary} w-full max-lg:hidden`} onClick={place}>Place demo order · {rupees(bill.total)} <Icon name="arrow" size={17} /></button>
        </div>
      </div>
      <Modal open={coupons} onClose={() => setCoupons(false)} heading="Student offers" sheet><CouponList onPick={() => setCoupons(false)} /></Modal>
    </Screen>
  );
}
