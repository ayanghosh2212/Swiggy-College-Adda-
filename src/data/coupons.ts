export type Coupon = {
  code: string; title: string; text: string; min: number;
  percent?: number; upTo?: number; flat?: number; freeDelivery?: boolean;
  /** Only usable while the Swiggy One trial perk is active. */
  one?: boolean;
};

export const DELIVERY_FEE = 10;

export const COUPONS: Coupon[] = [
  { code: "HOSTEL10", title: "10% off, up to ₹25", text: "On orders above ₹299", min: 299, percent: 10, upTo: 25 },
  { code: "FREEGATE", title: "Free gate delivery", text: "On orders above ₹249", min: 249, freeDelivery: true },
  { code: "SWIGGYONE", title: "10% off, up to ₹30", text: "Swiggy One Trial · above ₹199", min: 199, percent: 10, upTo: 30, one: true },
];

export type Bill = { items: number; delivery: number; discount: number; total: number; coupon?: string };

/** The one place prices are added up, used by basket, cart bar and order history. */
export function billFor(items: number, code: string, one: boolean): Bill {
  const coupon = COUPONS.find((c) => c.code === code && items >= c.min && (!c.one || one));
  const percentOff = coupon?.percent ? Math.min(Math.round((items * coupon.percent) / 100), coupon.upTo ?? Infinity) : 0;
  const discount = Math.min(items, percentOff + (coupon?.flat ?? 0));
  const delivery = items === 0 || (one && items >= 199) || coupon?.freeDelivery ? 0 : DELIVERY_FEE;
  return { items, delivery, discount, total: items - discount + delivery, coupon: coupon?.code };
}
