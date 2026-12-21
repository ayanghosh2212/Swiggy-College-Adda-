export const PERKS = [
  { name: "Free Pool Delivery Pass", text: "Free delivery on your next 3 pooled orders.", cost: 1500, icon: "bike" },
  { name: "₹50 Off Biryani Blues", text: "Valid on Adda Call orders above ₹120.", cost: 5000, icon: "utensils" },
  { name: "Swiggy One Hostel Trial (7 Days)", text: "Unlimited free delivery & 30% extra off.", cost: 250, icon: "gift" },
];
export const PERK = { poolPass: 0, biryani: 1, one: 2 } as const;

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// Slot ids 0–4 are fixed so ratings saved by the first version keep their meaning.
const LEGACY = ["Mon – Lunch", "Tue – Dinner", "Wed – Lunch", "Thu – Dinner", "Fri – Lunch"];
export const MEALS = DAYS.map((day, d) =>
  ["Breakfast", "Lunch", "Dinner"].map((meal, m) => {
    const name = `${day.slice(0, 3)} – ${meal}`;
    const legacy = LEGACY.indexOf(name);
    return { meal, name, id: legacy >= 0 ? legacy : 5 + d * 3 + m };
  }),
);

export const STORIES = [
  { name: "Rohan", n: 2 },
  { name: "Aditi", n: 1 },
  { name: "Arjun", n: 3 },
  { name: "Neha", n: 4 },
];

export type Bite = {
  id: string; author: string; avatar: number; photo: string; meal: string;
  stars: number; caption: string; fire: number; time: string; mine?: boolean;
};

export const BITES: Bite[] = [
  { id: "rohan", author: "Rohan", avatar: 2, photo: "chicken-biryani", meal: "Swiggy Order", stars: 5, caption: "Biryani at the gate hits different after labs.", fire: 24, time: "Today" },
  { id: "aditi", author: "Aditi", avatar: 1, photo: "mess-thali", meal: "Mess", stars: 4, caption: "Dal, rice and all the comfort I needed today.", fire: 18, time: "Today" },
  { id: "arjun", author: "Arjun", avatar: 3, photo: "outlet-pizza", meal: "Swiggy Order", stars: 5, caption: "Study break, one slice at a time.", fire: 15, time: "Today" },
  { id: "neha", author: "Neha", avatar: 4, photo: "roll", meal: "Swiggy Order", stars: 4, caption: "The unofficial post-class snack.", fire: 11, time: "Today" },
];

export const GAMES = [
  { name: "Math", icon: "math", bg: "bg-[#ffe7d7] text-[#973b1f]" },
  { name: "Puzzles", icon: "puzzle", bg: "bg-[#eae3fb] text-[#573a90]" },
  { name: "Memory", icon: "memory", bg: "bg-[#e2edff] text-[#234b85]" },
  { name: "Indoor Games", icon: "game", bg: "bg-[#dceee2] text-[#285d45]" },
];

export type Message = { name: string; place: string; text: string; time: string; n: number };
export const CHATTER: Message[] = [
  { name: "Rohan S.", place: "Hostel J, Room 204", text: "Anyone up for Biryani Blues Adda Call? 2 more needed to lock!", time: "11:12 PM", n: 2 },
  { name: "Aditi K.", place: "Room 112", text: "Joined! Mess dinner was terrible today, thank god for Adda Call.", time: "11:14 PM", n: 1 },
  { name: "Arjun M.", place: "Room 315", text: "Count me in too, batch is locked! See you guys at Hostel J gate.", time: "11:17 PM", n: 3 },
];

export const HOSTELS = ["Hostel A", "Hostel B", "Hostel C", "Hostel D", "Hostel J", "Hostel K"];
export const DROP_POINTS = ["Gate", "Common Room", "Night Canteen Counter"];
