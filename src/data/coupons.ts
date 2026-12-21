export type Coupon = {
  code: string; title: string; text: string; min: number;
  percent?: number; upTo?: number; flat?: number; freeDelivery?: boolean;
  /** Only usable while the Swiggy One trial perk is active. */
  one?: boolean;
};

export const DELIVERY_FEE = 10;

export const COUPONS: Coupon[] = [
  { code: "HOSTEL20", title: "20% off, up to ₹60", text: "On orders above ₹149", min: 149, percent: 20, upTo: 60 },
  { code: "MIDNIGHT30", title: "Flat ₹30 off", text: "On orders above ₹199", min: 199, flat: 30 },
  { code: "FREEGATE", title: "Free gate delivery", text: "On orders above ₹99", min: 99, freeDelivery: true },
  { code: "SWIGGYONE", title: "30% off, up to ₹75", text: "Swiggy One Hostel Trial members", min: 0, percent: 30, upTo: 75, one: true },
];

export type Bill = { items: number; delivery: number; discount: number; total: number; coupon?: string };

/** The one place prices are added up, used by basket, cart bar and order history. */
export function billFor(items: number, code: string, one: boolean): Bill {
  const coupon = COUPONS.find((c) => c.code === code && items >= c.min && (!c.one || one));
  const percentOff = coupon?.percent ? Math.min(Math.round((items * coupon.percent) / 100), coupon.upTo ?? Infinity) : 0;
  const discount = Math.min(items, percentOff + (coupon?.flat ?? 0));
  const delivery = items === 0 || one || coupon?.freeDelivery ? 0 : DELIVERY_FEE;
  return { items, delivery, discount, total: items - discount + delivery, coupon: coupon?.code };
}
