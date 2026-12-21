import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { ActionBar, Screen } from "../components/Screen";
import { card, muted, primary } from "../components/ui";
import { dish, photoOf } from "../data/menu";
import { notify, useAdda } from "../state/store";
import { BillRows } from "./Basket";

const STAGES = [
  { name: "Order confirmed", text: "The kitchen has your order", icon: "bag" },
  { name: "Being prepared", text: "Your food is on the stove", icon: "pot" },
  { name: "On the way", text: "The campus rider has your order", icon: "bike" },
  { name: "Delivered", text: "Enjoy your meal", icon: "check" },
];

export default function OrderStatus({ id }: { id: string }) {
  const { s, set, nav, toast } = useAdda();
  const order = s.orders.find((o) => o.id === id);
  if (!order?.bill) {
    return (
      <Screen title="Order status" width="narrow">
        <div className={`${card} space-y-3 p-5 text-center`}>
          <p>This order isn’t saved on this device.</p>
          <button className={`${primary} w-full`} onClick={() => nav.reset("profile")}>See order history</button>
        </div>
      </Screen>
    );
  }
  const stage = order.stage ?? 0;
  const done = stage >= STAGES.length - 1;
  const where = `${order.drop?.hostel} ${order.drop?.point}`;
  const lines = order.lines?.flatMap((l) => {
    const d = dish(l.id);
    return d ? [{ d, n: l.n }] : [];
  }) ?? [];

  const next = () => set((p) => {
    const orders = p.orders.map((o) => (o.id === id ? { ...o, stage: stage + 1 } : o));
    return stage + 1 === STAGES.length - 1
      ? notify({ ...p, orders }, "Your order was delivered", `Dropped at ${where}.`, `order/${id}`)
      : { ...p, orders };
  });
  const again = () => {
    set((p) => ({ ...p, cart: lines.reduce((c, l) => ({ ...c, [l.d.id]: (c[l.d.id] || 0) + l.n }), p.cart) }));
    toast("Added to your basket");
    nav.go("basket");
  };

  return (
    <Screen title="Order status" footer={
      <ActionBar label={done ? "Order again" : "Simulate next update"} onClick={done ? again : next} note={done ? undefined : "There is no live rider in this demo, so you move the order along."} />
    }>
      <div className="space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6 lg:space-y-0">
        <div className="space-y-4">
          <div className="rounded-[23px] bg-[#fff0db] px-5 py-6 text-center">
            <span key={stage} className={`mx-auto mb-3 grid size-16 animate-pop place-items-center rounded-full ${done ? "bg-[#c5efd1] text-[#175332]" : "bg-ember text-midnight"}`}><Icon name={STAGES[stage].icon} size={32} /></span>
            <h2 className="type-hero" role="status">{STAGES[stage].name}</h2>
            <p className={`${muted} mt-1`}>{STAGES[stage].text} · {where}</p>
          </div>
          <ol className={`${card} space-y-1 p-4`}>
            {STAGES.map(({ name }, i) => (
              <li key={name} className="flex min-h-10 items-center gap-3 text-sm" aria-current={i === stage ? "step" : undefined}>
                <span className={`grid size-7 place-items-center rounded-full transition-colors ${i <= stage ? "bg-ember text-midnight" : "bg-[#f1eae0] text-muted"}`}>{i < stage || done ? <Icon name="check" size={15} /> : i + 1}</span>
                <span className={i === stage ? "font-extrabold" : "text-muted"}>{name}</span>
              </li>
            ))}
          </ol>
        </div>
        <section className={`${card} p-4`}>
          <h2 className="text-lg font-semibold">Order summary</h2>
          <ul className="my-2 divide-y divide-line">
            {lines.map(({ d, n }) => (
              <li key={d.id} className="flex items-center gap-3 py-2.5 text-sm"><Photo name={photoOf(d)} alt={d.name} className="size-11 shrink-0 rounded-lg" /><span>{n} × {d.name}</span></li>
            ))}
          </ul>
          <BillRows bill={order.bill} count={lines.reduce((t, l) => t + l.n, 0)} />
          <p className="mt-3 text-sm text-muted">{order.pay}. No payment was collected.</p>
        </section>
      </div>
    </Screen>
  );
}
