import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PERK, PERKS, STREAK_MILESTONES, type Bite, type Message } from "../data/campus";
import { billFor, type Bill } from "../data/coupons";
import { dish, outlet } from "../data/menu";
import type { Dish } from "../data/types";
import { useRouter, type Router } from "./router";

/** Bumped key so the tougher reward economy applies cleanly without old cached balances. */
const KEY = "hostel-adda-v2";

export type Drop = { hostel: string; point: string; room: string; note: string };
export type Order = {
  title: string; total: number;
  id?: string; lines?: { id: string; n: number }[]; bill?: Bill; drop?: Drop; pay?: string; stage?: number; at?: number;
};
type Slots<T> = Record<string, Record<string, T>>;

export type State = {
  coins: number; xp: number;
  cart: Record<string, number>; favorites: string[]; claimed: number[];
  ratings: Slots<number>; feedback: Slots<string>; voted: string[];
  submittedRatings: Slots<number>; submittedFeedback: Slots<string>;
  messages: Message[];
  restaurant: string; members: number; deliveries: number; tracking: number;
  orders: Order[]; gameWins: number;
  gameCoinDay?: number; gameCoinsToday?: number;
  claimedStreaks?: number[]; swiggyCash?: number;
  activity: { name: string; coins: number; xp: number }[];
  notifications: { title: string; text: string; to: string }[];
  unread: boolean; weekend: string;
  bites: Bite[]; fired: string[]; snapStreak: number; lastSnapDay: number;
  coupon: string; drop: Drop; pay: string;
  poolPassLeft: number; biryaniVoucher: boolean; oneUntil: number;
  poolBill: PoolBill | null;
};

export type PoolBill = { price: number; fee: number; off: number; total: number };

const START: State = {
  coins: 45, xp: 125,
  cart: {}, favorites: [], claimed: [],
  ratings: {}, feedback: {}, voted: [], submittedRatings: {}, submittedFeedback: {},
  messages: [],
  restaurant: "biryani", members: 0, deliveries: 0, tracking: 0,
  orders: [], gameWins: 0,
  gameCoinDay: 0, gameCoinsToday: 0,
  claimedStreaks: [], swiggyCash: 0,
  activity: [
    { name: "Daily Streak Bonus", coins: 0, xp: 5 },
    { name: "Arena · Math", coins: 5, xp: 10 },
  ],
  notifications: [
    { title: "Tonight’s Mess Poll is live", text: "Rate your meals to trigger tonight’s Adda Call.", to: "mess" },
    { title: "Your 12-day streak is alive", text: "Day 7 Free Delivery unlocked! Next: Day 21.", to: "wallet" },
  ],
  unread: true, weekend: "",
  bites: [], fired: [], snapStreak: 12, lastSnapDay: 0,
  coupon: "", drop: { hostel: "Hostel J", point: "Gate", room: "", note: "" }, pay: "UPI at the gate",
  poolPassLeft: 0, biryaniVoucher: false, oneUntil: 0, poolBill: null,
};

const TRIAL = 3 * 864e5;

function load(): State {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    const s: State = { ...START, ...saved, drop: { ...START.drop, ...saved.drop } };
    for (const week of s.voted) {
      s.submittedRatings = { [week]: s.ratings[week] || {}, ...s.submittedRatings };
      s.submittedFeedback = { [week]: s.feedback[week] || {}, ...s.submittedFeedback };
    }
    // Perks claimed before they had any effect start working now.
    if (s.claimed.includes(PERK.one) && saved.oneUntil === undefined) s.oneUntil = Date.now() + TRIAL;
    if (s.claimed.includes(PERK.poolPass) && saved.poolPassLeft === undefined) s.poolPassLeft = 1;
    if (s.claimed.includes(PERK.biryani) && saved.biryaniVoucher === undefined) s.biryaniVoucher = true;
    s.cart = Object.fromEntries(Object.entries(s.cart).filter(([id, n]) => dish(id) && n > 0));
    return s;
  } catch {
    return START;
  }
}

export const earn = (s: State, name: string, coins: number, xp: number): State => {
  const mult = s.claimedStreaks?.includes(250) ? 2 : 1;
  const c = coins > 0 ? coins * mult : coins;
  const x = xp > 0 ? xp * mult : xp;
  return { ...s, coins: s.coins + c, xp: s.xp + x, activity: [{ name, coins: c, xp: x }, ...s.activity] };
};
export const streakOf = (s: State) => (s.lastSnapDay && today() - s.lastSnapDay > 1 ? 0 : s.snapStreak);
export const notify = (s: State, title: string, text: string, to: string): State => ({
  ...s, unread: true, notifications: [{ title, text, to }, ...s.notifications],
});

/** What one person pays for the pooled combo, including claimed Adda Call perks. */
export function poolBillFor(s: State): PoolBill {
  const price = outlet(s.restaurant)?.pool?.price ?? 0;
  const fee = s.poolPassLeft > 0 ? 0 : 10;
  const off = s.restaurant === "biryani" && s.biryaniVoucher && price >= 139 ? 25 : 0;
  return { price, fee, off, total: price + fee - off };
}

type Adda = {
  s: State;
  set: (change: (s: State) => State) => void;
  nav: Router;
  toast: (text: string) => void;
  toastText: string;
  lines: { dish: Dish; n: number }[];
  count: number;
  bill: Bill;
  one: boolean;
  add: (id: string, by: number) => void;
  toggleFavorite: (id: string) => void;
  claim: (index: number) => void;
  claimStreak: (day: number) => void;
  joinPool: () => void;
  openDish: (id: string) => void;
  dishId: string;
  picking: boolean;
  pickDrop: (open: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  /** Demo progress of the community's own batch, separate from your pool. */
  squad: number;
  setSquad: (stage: number) => void;
};

const Ctx = createContext<Adda | null>(null);
export const useAdda = () => {
  const value = useContext(Ctx);
  if (!value) throw new Error("useAdda must be used inside AddaProvider");
  return value;
};

export function AddaProvider({ children }: { children: ReactNode }) {
  const [s, set] = useState(load);
  const [toastText, setToast] = useState("");
  const [dishId, openDish] = useState("");
  const [picking, pickDrop] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  // Top-level destinations start fresh; going back to a list keeps its search.
  const nav = useMemo<Router>(() => ({ ...router, reset: (to) => { setQuery(""); router.reset(to); } }), [router.path, router.restored]);

  // The phone's back button should never leave a sheet floating over the next screen.
  useEffect(() => { openDish(""); pickDrop(false); }, [router.path]);
  const [squad, setSquad] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      // Storage can be full or blocked; the session still works in memory.
    }
  }, [s]);

  const toast = useCallback((text: string) => {
    clearTimeout(timer.current);
    setToast(text);
    timer.current = setTimeout(() => setToast(""), 2800);
  }, []);

  const value = useMemo<Adda>(() => {
    const lines = Object.entries(s.cart).flatMap(([id, n]) => {
      const item = dish(id);
      return item && n > 0 ? [{ dish: item, n }] : [];
    });
    const one = s.oneUntil > Date.now();
    return {
      s, set, nav, toast, toastText, lines, one, openDish, dishId, picking, pickDrop, query, setQuery, squad, setSquad,
      count: lines.reduce((sum, l) => sum + l.n, 0),
      bill: billFor(lines.reduce((sum, l) => sum + l.n * l.dish.price, 0), s.coupon, one),
      add: (id, by) => set((p) => {
        const cart = { ...p.cart, [id]: Math.max(0, (p.cart[id] || 0) + by) };
        if (!cart[id]) delete cart[id];
        return { ...p, cart };
      }),
      toggleFavorite: (id) => set((p) => ({
        ...p, favorites: p.favorites.includes(id) ? p.favorites.filter((f) => f !== id) : [...p.favorites, id],
      })),
      claim: (index) => {
        const perk = PERKS[index];
        if (s.coins < perk.cost || s.claimed.includes(index)) return;
        set((p) => notify(
          earn({
            ...p,
            claimed: [...p.claimed, index],
            poolPassLeft: index === PERK.poolPass ? 1 : p.poolPassLeft,
            biryaniVoucher: index === PERK.biryani || p.biryaniVoucher,
            oneUntil: index === PERK.one ? Date.now() + TRIAL : p.oneUntil,
          }, perk.name, -perk.cost, 0),
          "Campus perk claimed", perk.name, "wallet",
        ));
        toast("Perk claimed and added to your wallet");
      },
      claimStreak: (day) => {
        const milestone = STREAK_MILESTONES.find((m) => m.day === day);
        const claimed = s.claimedStreaks ?? [];
        if (!milestone || streakOf(s) < day || claimed.includes(day)) return;
        set((p) => {
          const nextClaimed = [...(p.claimedStreaks ?? []), day];
          const next: State = {
            ...p,
            claimedStreaks: nextClaimed,
            poolPassLeft: day === 7 ? p.poolPassLeft + 1 : p.poolPassLeft,
            swiggyCash: day === 21 ? (p.swiggyCash ?? 0) + 21 : (p.swiggyCash ?? 0),
            oneUntil: day === 50 ? Math.max(p.oneUntil, Date.now()) + 30 * 864e5 : p.oneUntil,
            activity: [{ name: `Day ${day} Streak · ${milestone.title}`, coins: 0, xp: 0 }, ...p.activity],
          };
          return notify(next, `Day ${day} milestone claimed`, milestone.title, "wallet");
        });
        toast(`Day ${day}: ${milestone.title} claimed`);
      },
      joinPool: () => set((p) => {
        if (p.members >= 5) return p;
        const members = p.members + 1;
        const name = outlet(p.restaurant)?.name ?? "Adda Call";
        if (members < 5) return notify({ ...p, members }, "A student joined your pool", `${members}/5 students have joined.`, "pool");
        const poolBill = poolBillFor(p);
        return notify(
          {
            ...p, members, tracking: 1, poolBill,
            poolPassLeft: Math.max(0, p.poolPassLeft - 1),
            biryaniVoucher: p.biryaniVoucher && !poolBill.off,
            orders: [{ title: `${name} · Campus Pool`, total: poolBill.total, at: Date.now() }, ...p.orders],
          },
          "Batch locked!", "5/5 students joined. Your Adda order is confirmed.", "pool",
        );
      }),
    };
  }, [s, nav, toast, toastText, dishId, picking, query, squad]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const clock = () =>
  new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()).toUpperCase();
/** Day number in India time, used for the once-a-day snap streak. */
export const today = () => Math.floor((Date.now() + 198e5) / 864e5);
/** Monday of the week as Y-M-D, the key under which mess ratings are saved. */
export const weekKey = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
