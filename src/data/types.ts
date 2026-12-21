export type OutletId =
  | "canteen" | "rasoi" | "biryani" | "pizza" | "burger" | "dosa" | "wok" | "sweets";

export type Dish = {
  id: string;
  outlet: OutletId;
  name: string;
  description: string;
  /** Section heading inside the outlet's menu. */
  cat: string;
  /** Craving shown in "What's on your mind?". */
  craving: string;
  rating: string;
  time: string;
  price: number;
  veg: boolean;
  /** Photo name in /public/photos. Defaults to the dish id. */
  image?: string;
  was?: number;
  tag?: string;
  ratings?: string;
};

export type Outlet = {
  id: OutletId;
  name: string;
  cuisine: string;
  blurb: string;
  photo: string;
  rating: string;
  time: string;
  minutes: number;
  hours: string;
  /** Combo offered as a five-person Adda Call pool. */
  pool?: { meal: string; price: number };
};
