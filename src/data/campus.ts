export const PERKS = [
  { name: "Free Pool Delivery Pass", text: "Free delivery on 1 pooled order.", cost: 3000, icon: "bike" },
  { name: "₹25 Off Biryani Blues", text: "Valid on Biryani Blues Adda Call (₹139+).", cost: 7500, icon: "utensils" },
  { name: "Swiggy One Hostel Trial (3 Days)", text: "Free delivery & 10% off (max ₹30) above ₹199.", cost: 5000, icon: "gift" },
];
export const PERK = { poolPass: 0, biryani: 1, one: 2 } as const;

export type StreakMilestone = { day: number; title: string; text: string; icon: string };
export const STREAK_MILESTONES: StreakMilestone[] = [
  { day: 7, title: "Free Delivery", text: "1 free delivery pass added to your account.", icon: "bike" },
  { day: 21, title: "₹21 Swiggy Cash", text: "Credited straight to your Swiggy wallet.", icon: "coins" },
  { day: 50, title: "Arena Badge & Swiggy One Free", text: "Exclusive Arena badge + Swiggy One (30 days).", icon: "trophy" },
  { day: 100, title: "Swiggy Merchandise & Silver Badge", text: "Official Swiggy merch kit + Silver badge.", icon: "gift" },
  { day: 250, title: "Swiggy Hoodie & 2× Points", text: "Limited Swiggy hoodie + 2× XP & coins.", icon: "spark" },
  { day: 365, title: "1 Free Meal / Month (1 Semester)", text: "One free campus meal every month for a semester.", icon: "utensils" },
];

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
