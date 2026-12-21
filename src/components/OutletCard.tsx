import type { Outlet } from "../data/types";
import { useAdda } from "../state/store";
import { Photo } from "./Photo";
import { card } from "./ui";

export const outletPath = (id: string) => (id === "canteen" || id === "rasoi" ? id : `outlet/${id}`);

export function OutletCard({ place, detail = false, className = "" }: { place: Outlet; detail?: boolean; className?: string }) {
  const { nav } = useAdda();
  return (
    <button onClick={() => nav.go(outletPath(place.id))} className={`${card} zoom-photo min-w-0 overflow-hidden text-left ${className}`}>
      <Photo name={place.photo} alt={`Food from ${place.name}`} className={`${detail ? "aspect-[16/9]" : "h-25"} w-full lg:h-auto lg:aspect-[16/10]`} />
      <span className="block px-2.5 py-2 lg:px-3.5 lg:py-3">
        <strong className="block text-sm lg:text-base">{place.name}</strong>
        <span className="block text-sm text-[#3d6553]">★ {place.rating} · {detail ? place.time : place.cuisine.split(/[ ,]/)[0]}</span>
        {detail && <span className="block text-sm text-muted">{place.cuisine}</span>}
      </span>
    </button>
  );
}
