import { outlet, photoOf } from "../data/menu";
import type { Dish } from "../data/types";
import { rupees, useAdda } from "../state/store";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import { card, IconButton, Modal, muted, Pill } from "./ui";

export function VegMark({ veg }: { veg: boolean }) {
  return (
    <span role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"} title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-grid size-[15px] shrink-0 place-items-center rounded-[4px] border-[1.5px] ${veg ? "border-[#16704d] text-[#16704d]" : "border-[#a83224] text-[#a83224]"}`}>
      <span className="size-[7px] rounded-full bg-current" />
    </span>
  );
}

export function AddButton({ item, wide = false }: { item: Dish; wide?: boolean }) {
  const { s, add } = useAdda();
  const n = s.cart[item.id] || 0;
  const size = wide ? "w-full" : "w-[116px]";
  if (!n) {
    return (
      <button onClick={() => add(item.id, 1)} aria-label={`Add ${item.name}`}
        className={`flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-xl border border-[#eec29d] bg-[#fff3e5] px-3.5 text-sm font-extrabold text-rust ${size}`}>
        ADD <Icon name="plus" size={15} />
      </button>
    );
  }
  return (
    <div className={`flex shrink-0 animate-enter items-center justify-between rounded-xl border border-[#ecc39e] bg-[#fff3e5] text-rust ${size}`}>
      <button aria-label={`Remove one ${item.name}`} onClick={() => add(item.id, -1)} className="grid size-[42px] place-items-center"><Icon name="minus" size={15} /></button>
      <span key={n} className="animate-tick font-extrabold tabular-nums" aria-live="polite">{n}</span>
      <button aria-label={`Add one ${item.name}`} onClick={() => add(item.id, 1)} className="grid size-[42px] place-items-center"><Icon name="plus" size={15} /></button>
    </div>
  );
}

export function Price({ item }: { item: Dish }) {
  return (
    <span>
      <strong className="text-base">{rupees(item.price)}</strong>
      {item.was && <> <s className="text-sm text-[#615951]">{rupees(item.was)}</s> <Pill>{Math.floor((1 - item.price / item.was) * 100)}% OFF</Pill></>}
    </span>
  );
}

const Rating = ({ item }: { item: Dish }) => (
  <p className="mt-1 text-sm font-bold"><span className="text-leaf">★ {item.rating}</span>{item.ratings ? ` (${item.ratings})` : ""} · {item.time}</p>
);

function Heart({ item, className = "" }: { item: Dish; className?: string }) {
  const { s, toggleFavorite } = useAdda();
  const on = s.favorites.includes(item.id);
  return <IconButton name="heart" label={`${on ? "Remove favourite" : "Favourite"} ${item.name}`} pressed={on} onClick={() => toggleFavorite(item.id)} className={`bg-white text-rust shadow-sm ${className}`} />;
}

/** Menu row from the Figma canteen screen. */
export function DishCard({ item, showOutlet = false }: { item: Dish; showOutlet?: boolean }) {
  const { openDish } = useAdda();
  return (
    <article className={`${card} zoom-photo flex flex-col p-3`}>
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <button aria-label={`View ${item.name}`} onClick={() => openDish(item.id)} className="block rounded-[13px]">
            <Photo name={photoOf(item)} alt={item.name} className="size-[92px] rounded-[13px] sm:size-[104px]" />
          </button>
          <Heart item={item} className="absolute -top-2 -right-2 size-9! before:absolute before:-inset-1" />
        </div>
        <div className="min-w-0">
          <h3 className="flex items-start gap-1.5 font-display text-[16px] leading-tight font-extrabold">
            <span className="mt-0.5 flex shrink-0"><VegMark veg={item.veg} /></span>
            <button className="text-left" onClick={() => openDish(item.id)}>{item.name}</button>
          </h3>
          <p className={`${muted} mt-1 line-clamp-2`}>{item.description}</p>
          <Rating item={item} />
          {showOutlet && <p className="text-sm text-muted">{outlet(item.outlet)?.name}</p>}
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
        <Price item={item} />
        <AddButton item={item} />
      </div>
      {item.tag && <Pill className="mt-2">{item.tag}</Pill>}
    </article>
  );
}

/** Photo-first card for the horizontal rails. */
export function DishTile({ item }: { item: Dish }) {
  const { openDish } = useAdda();
  return (
    <article className={`${card} zoom-photo flex w-[186px] shrink-0 snap-start flex-col overflow-hidden lg:w-auto`}>
      <button aria-label={`View ${item.name}`} onClick={() => openDish(item.id)} className="relative block w-full">
        <Photo name={photoOf(item)} alt={item.name} className="aspect-[4/3] w-full" />
      </button>
      <div className="flex flex-1 flex-col p-2.5">
        <h3 className="flex items-start gap-1.5 text-sm leading-snug font-bold"><span className="mt-0.5 flex shrink-0"><VegMark veg={item.veg} /></span>{item.name}</h3>
        <p className="mt-0.5 text-sm text-[#3d6553]">★ {item.rating} · {outlet(item.outlet)?.name}</p>
        <div className="mt-auto flex items-center justify-between gap-1 pt-2">
          <strong>{rupees(item.price)}</strong><AddButton item={item} />
        </div>
      </div>
    </article>
  );
}

export function DishSheet({ item, onClose }: { item?: Dish; onClose: () => void }) {
  const { nav } = useAdda();
  const place = item && outlet(item.outlet);
  return (
    <Modal open={!!item} onClose={onClose} heading={item?.name ?? "Dish"} sheet hideHeading>
      {item && place && (
        <>
          <Photo name={photoOf(item)} alt={item.name} className="-mx-1 aspect-[4/3] rounded-[18px]" eager />
          <div className="mt-3 flex items-start justify-between gap-3">
            <h3 className="flex items-start gap-2 text-xl leading-tight font-bold tracking-tight"><span className="mt-1.5 flex shrink-0"><VegMark veg={item.veg} /></span>{item.name}</h3>
            <Heart item={item} className="border border-line" />
          </div>
          <Rating item={item} />
          <p className={`${muted} mt-2`}>{item.description}</p>
          <button onClick={() => { onClose(); nav.go(`outlet/${place.id}`); }} className="mt-1 flex min-h-11 items-center gap-1 text-sm font-semibold text-rust">
            From {place.name} <Icon name="chevron" size={15} />
          </button>
          <div className="mt-2 flex items-center justify-between gap-3 border-t border-line pt-3">
            <Price item={item} />
            <AddButton item={item} />
          </div>
        </>
      )}
    </Modal>
  );
}
