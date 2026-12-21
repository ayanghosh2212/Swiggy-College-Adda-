import { DROP_POINTS, HOSTELS } from "../data/campus";
import { useAdda, type Drop } from "../state/store";
import { Icon } from "./Icon";
import { Chips, Modal, primary } from "./ui";

export function DropPicker() {
  const { s, set, picking, pickDrop, toast } = useAdda();
  const change = (patch: Partial<Drop>) => set((p) => ({ ...p, drop: { ...p.drop, ...patch } }));
  const field = "mt-1 min-h-12 w-full rounded-[14px] border border-[#e7dfd3] bg-white px-3 text-sm font-normal";
  return (
    <Modal open={picking} onClose={() => pickDrop(false)} heading="Deliver to" sheet>
      <form className="space-y-3 text-sm" onSubmit={(e) => { e.preventDefault(); pickDrop(false); toast(`Delivering to ${s.drop.hostel} ${s.drop.point}`); }}>
        <p className="flex items-center gap-1 text-muted"><Icon name="pin" size={15} /> NIT Jamshedpur</p>
        <label className="block font-semibold">Hostel
          <select className={field} value={s.drop.hostel} onChange={(e) => change({ hostel: e.target.value })}>{HOSTELS.map((h) => <option key={h}>{h}</option>)}</select>
        </label>
        <div><p className="mb-1 font-semibold">Drop point</p><Chips label="Drop point" options={DROP_POINTS} value={s.drop.point} onChange={(point) => change({ point })} /></div>
        <label className="block font-semibold">Room number (optional)
          <input className={field} maxLength={10} value={s.drop.room} onChange={(e) => change({ room: e.target.value })} placeholder="204" />
        </label>
        <label className="block font-semibold">Instructions for the rider (optional)
          <input className={field} maxLength={80} value={s.drop.note} onChange={(e) => change({ note: e.target.value })} placeholder="Call when you reach the gate" />
        </label>
        <button className={`${primary} w-full`}>Save location</button>
      </form>
    </Modal>
  );
}
