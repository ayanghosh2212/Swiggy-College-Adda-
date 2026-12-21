import type { Dish, Outlet, OutletId } from "./types";

/**
 * Sample catalogue. The first six dishes and the three pool combos come from the
 * original prototype; the rest extends it. Swap this file for an API response when
 * a backend exists: every screen reads outlets and dishes from here.
 */
export const OUTLETS: Outlet[] = [
  { id: "canteen", name: "Night Canteen", cuisine: "Maggi, rolls, chai", blurb: "Late-night campus cravings delivered to Hostel J Gate", photo: "outlet-canteen", rating: "4.7", time: "10–20 mins", minutes: 15, hours: "11 PM – 4 AM" },
  { id: "rasoi", name: "Maa Ki Rasoi", cuisine: "Homestyle North Indian", blurb: "Ghar jaisa khana, hostel-friendly prices.", photo: "thali", rating: "4.8", time: "20–25 mins", minutes: 22, hours: "8 AM – 10 PM" },
  { id: "biryani", name: "Biryani Blues", cuisine: "Hyderabadi biryani, kebabs", blurb: "Slow-cooked dum biryani, sealed and sent to campus.", photo: "biryani", rating: "4.3", time: "30–35 mins", minutes: 32, hours: "11 AM – 1 AM", pool: { meal: "Chicken Biryani + Raita", price: 139 } },
  { id: "pizza", name: "Domino's Pizza", cuisine: "Pizza, pasta, sides", blurb: "Hot pizzas for study breaks and match nights.", photo: "outlet-pizza", rating: "4.4", time: "25–30 mins", minutes: 28, hours: "11 AM – 2 AM", pool: { meal: "2 Medium Pizzas + Pepsi", price: 159 } },
  { id: "burger", name: "Burger King", cuisine: "Burgers, fries, shakes", blurb: "Stacked burgers and crispy sides.", photo: "burger-fries", rating: "4.2", time: "25–30 mins", minutes: 27, hours: "11 AM – 1 AM", pool: { meal: "Burger + Fries + Coke", price: 149 } },
  { id: "dosa", name: "Dosa Darbar", cuisine: "South Indian", blurb: "Crisp dosas and steaming idlis, morning to midnight.", photo: "idli-vada", rating: "4.6", time: "15–20 mins", minutes: 18, hours: "7 AM – 12 AM" },
  { id: "wok", name: "Campus Wok", cuisine: "Momos, noodles, Indo-Chinese", blurb: "Wok-tossed plates and momos by the dozen.", photo: "outlet-wok", rating: "4.5", time: "20–25 mins", minutes: 22, hours: "12 PM – 1 AM" },
  { id: "sweets", name: "Meetha Adda", cuisine: "Desserts, shakes, ice cream", blurb: "Something sweet after every submission.", photo: "outlet-sweets", rating: "4.7", time: "10–15 mins", minutes: 13, hours: "12 PM – 2 AM" },
];

type Row = Omit<Dish, "outlet">;
const at = (outlet: OutletId, rows: Row[]): Dish[] => rows.map((row) => ({ ...row, outlet }));

export const DISHES: Dish[] = [
  ...at("canteen", [
    { id: "maggi", name: "Double Egg Cheese Maggi", description: "Spicy street-style Maggi with 2 eggs & melted cheese.", cat: "Maggi & Noodles", craving: "Noodles", rating: "4.8", ratings: "210+", time: "15 mins", price: 65, was: 80, veg: false, tag: "Hostel Favorite · Bestseller" },
    { id: "roll", name: "Spicy Paneer Tikka Roll", description: "Tandoori paneer, spiced onions & mint chutney in rumali.", cat: "Rolls & Wraps", craving: "Rolls", rating: "4.7", time: "15–20 mins", price: 85, veg: true },
    { id: "wrap", name: "Grilled Chicken Wrap", description: "Grilled chicken, cabbage, herbs and lime in a soft tortilla.", cat: "Rolls & Wraps", craving: "Rolls", rating: "4.5", time: "15–20 mins", price: 99, veg: false },
    { id: "chai", name: "Adrak Chai & Bun Maska", description: "Spiced ginger tea with a soft buttered bun.", cat: "Beverages", craving: "Beverages", rating: "4.9", time: "10 mins", price: 49, veg: true },
    { id: "cold-coffee", name: "Iced Cold Coffee", description: "Strong coffee over ice with a pour of cold milk.", cat: "Beverages", craving: "Beverages", rating: "4.6", time: "10 mins", price: 69, veg: true },
    { id: "sandwich", name: "Grilled Paneer Sandwich", description: "Toasted bread, paneer tikka and mint chutney.", cat: "Sandwiches", craving: "Sandwiches", rating: "4.6", time: "15 mins", price: 69, veg: true },
    { id: "samosa", name: "Aloo Samosa (3 pcs)", description: "Crisp potato samosas with green and tamarind chutney.", cat: "Snacks", craving: "Snacks", rating: "4.7", time: "10 mins", price: 45, veg: true },
    { id: "pav-bhaji", name: "Butter Pav Bhaji", description: "Mashed vegetable bhaji, buttered pav, onion and lime.", cat: "Snacks", craving: "Snacks", rating: "4.6", time: "15 mins", price: 79, veg: true },
  ]),
  ...at("rasoi", [
    { id: "meal", name: "Maa Ki Rasoi Homestyle Thali", description: "Comforting rice, dal and home-style sides.", cat: "Maa Ki Rasoi", craving: "Thalis", rating: "4.8", time: "20 mins", price: 79, veg: true, image: "thali" },
    { id: "rice", name: "Chicken Biryani & Raita", description: "Fragrant basmati rice with spiced chicken and cooling raita.", cat: "Maa Ki Rasoi", craving: "Biryani", rating: "4.7", time: "25 mins", price: 119, veg: false, image: "chicken-biryani" },
    { id: "roti-thali", name: "Dal Sabzi Roti Thali", description: "Dal, mixed vegetable sabzi and warm rotis on a steel plate.", cat: "Maa Ki Rasoi", craving: "Thalis", rating: "4.6", time: "20 mins", price: 89, veg: true },
    { id: "rajma", name: "Rajma Chawal", description: "Slow-simmered kidney beans over steamed basmati.", cat: "Maa Ki Rasoi", craving: "Thalis", rating: "4.8", time: "20 mins", price: 85, veg: true },
    { id: "paratha", name: "Aloo Paratha & Curd", description: "Stuffed parathas with butter, fresh curd and onion.", cat: "Maa Ki Rasoi", craving: "Parathas", rating: "4.7", time: "20 mins", price: 69, veg: true },
    { id: "chole", name: "Chole Bhature", description: "Puffed bhature, spicy chickpeas and pickled onion.", cat: "Maa Ki Rasoi", craving: "Parathas", rating: "4.6", time: "25 mins", price: 89, veg: true },
    { id: "paneer", name: "Paneer Butter Masala", description: "Soft paneer in a creamy tomato gravy. Serves one.", cat: "Maa Ki Rasoi", craving: "Thalis", rating: "4.7", time: "25 mins", price: 129, veg: true },
  ]),
  ...at("biryani", [
    { id: "dum-biryani", name: "Hyderabadi Dum Biryani", description: "The signature dum biryani, sealed and slow-cooked.", cat: "Biryani", craving: "Biryani", rating: "4.4", time: "30 mins", price: 149, veg: false, image: "biryani", tag: "Bestseller" },
    { id: "veg-biryani", name: "Vegetable Biryani Bowl", description: "Saffron basmati with seasonal vegetables and herbs.", cat: "Biryani", craving: "Biryani", rating: "4.2", time: "30 mins", price: 119, veg: true },
    { id: "kebab", name: "Chicken Seekh Kebab", description: "Char-grilled minced chicken skewers.", cat: "Kebabs", craving: "Snacks", rating: "4.3", time: "25 mins", price: 129, veg: false },
    { id: "gulab-jamun", name: "Gulab Jamun", description: "Warm milk dumplings in cardamom syrup.", cat: "Sweet endings", craving: "Desserts", rating: "4.6", time: "10 mins", price: 49, veg: true },
  ]),
  ...at("pizza", [
    { id: "farmhouse", name: "Cheese Burst Farmhouse", description: "Capsicum, tomato, mushroom and a molten cheese centre.", cat: "Pizzas", craving: "Pizzas", rating: "4.5", time: "25 mins", price: 189, veg: true, image: "pizza", tag: "Bestseller" },
    { id: "margherita", name: "Classic Margherita", description: "Tomato, mozzarella and fresh basil.", cat: "Pizzas", craving: "Pizzas", rating: "4.4", time: "25 mins", price: 119, veg: true },
    { id: "pepperoni", name: "Pepperoni Pizza", description: "Loaded pepperoni over a full layer of mozzarella.", cat: "Pizzas", craving: "Pizzas", rating: "4.3", time: "25 mins", price: 199, veg: false },
    { id: "spinach-pizza", name: "Spinach & Ricotta Pizza", description: "Wilted spinach, tomato and spoonfuls of soft cheese.", cat: "Pizzas", craving: "Pizzas", rating: "4.2", time: "25 mins", price: 169, veg: true },
    { id: "pasta", name: "Penne Arrabbiata", description: "Penne in a spicy tomato sauce.", cat: "Pasta & Sides", craving: "Pasta", rating: "4.3", time: "20 mins", price: 129, veg: true },
    { id: "garlic-bread", name: "Cheese Garlic Bread", description: "Toasted garlic bread under melted cheese and herbs.", cat: "Pasta & Sides", craving: "Snacks", rating: "4.6", time: "15 mins", price: 99, veg: true },
  ]),
  ...at("burger", [
    { id: "classic-burger", name: "Flame-Grilled Classic", description: "Grilled patty, lettuce, tomato, onion and cheese.", cat: "Burgers", craving: "Burgers", rating: "4.3", time: "20 mins", price: 129, veg: false, tag: "Bestseller" },
    { id: "triple-burger", name: "Smoky Triple Stack", description: "Three patties, cheddar and crisp smoky onions.", cat: "Burgers", craving: "Burgers", rating: "4.4", time: "25 mins", price: 199, veg: false },
    { id: "fries", name: "Salted Fries", description: "Skin-on fries with sea salt.", cat: "Sides & Drinks", craving: "Snacks", rating: "4.4", time: "10 mins", price: 79, veg: true },
    { id: "crispy-platter", name: "Crispy Chicken Platter", description: "Fried chicken bites and strips with three dips.", cat: "Sides & Drinks", craving: "Snacks", rating: "4.2", time: "20 mins", price: 179, veg: false },
    { id: "cola", name: "Chilled Coke Can", description: "300 ml can, straight from the fridge.", cat: "Sides & Drinks", craving: "Beverages", rating: "4.5", time: "5 mins", price: 40, veg: true },
  ]),
  ...at("dosa", [
    { id: "masala-dosa", name: "Masala Dosa", description: "Crisp dosa with potato masala, sambar and chutneys.", cat: "Dosas & Uttapam", craving: "Dosa", rating: "4.7", time: "15 mins", price: 79, veg: true, tag: "Bestseller" },
    { id: "uttapam", name: "Mini Uttapam Plate", description: "Soft, thick rice pancakes topped with onion and tomato.", cat: "Dosas & Uttapam", craving: "Dosa", rating: "4.4", time: "20 mins", price: 75, veg: true },
    { id: "idli", name: "Steamed Idli (3 pcs)", description: "Soft idlis with fresh coconut chutney.", cat: "Idli & Vada", craving: "Idli", rating: "4.6", time: "10 mins", price: 49, veg: true },
    { id: "vada", name: "Medu Vada (2 pcs)", description: "Crisp lentil vadas with coconut chutney.", cat: "Idli & Vada", craving: "Idli", rating: "4.5", time: "15 mins", price: 55, veg: true },
    { id: "filter-coffee", name: "Filter Coffee", description: "Frothy South Indian coffee in a steel davara.", cat: "Beverages", craving: "Beverages", rating: "4.8", time: "10 mins", price: 35, veg: true },
  ]),
  ...at("wok", [
    { id: "momos", name: "Steamed Chicken Momos", description: "Hand-pleated momos with soup and spicy chutney.", cat: "Momos", craving: "Momos", rating: "4.7", time: "15 mins", price: 79, veg: false, tag: "Bestseller" },
    { id: "momo-platter", name: "Fried & Steamed Momo Platter", description: "Three styles on one plate, made for sharing.", cat: "Momos", craving: "Momos", rating: "4.5", time: "20 mins", price: 139, veg: false },
    { id: "hakka", name: "Veg Hakka Noodles", description: "Thin noodles tossed on high heat with vegetables.", cat: "Noodles & Rice", craving: "Noodles", rating: "4.4", time: "20 mins", price: 99, veg: true },
    { id: "fried-rice", name: "Veg Fried Rice", description: "Wok-tossed rice with beans, carrot and spring onion.", cat: "Noodles & Rice", craving: "Fried Rice", rating: "4.3", time: "20 mins", price: 99, veg: true },
    { id: "manchurian", name: "Dry Gobi Manchurian", description: "Crisp cauliflower fritters in garlic, chilli and soy.", cat: "Starters", craving: "Snacks", rating: "4.4", time: "20 mins", price: 109, veg: true },
  ]),
  ...at("sweets", [
    { id: "ice-cream", name: "Mango Ice Cream", description: "Three scoops, served cold.", cat: "Ice Cream & Shakes", craving: "Ice Cream", rating: "4.6", time: "10 mins", price: 69, veg: true },
    { id: "milkshake", name: "Oreo Chocolate Shake", description: "Thick shake with cream, cocoa and a cookie on top.", cat: "Ice Cream & Shakes", craving: "Beverages", rating: "4.7", time: "10 mins", price: 99, veg: true },
    { id: "lassi", name: "Sweet Lassi", description: "Chilled, lightly sweet yoghurt drink.", cat: "Ice Cream & Shakes", craving: "Beverages", rating: "4.5", time: "5 mins", price: 49, veg: true },
    { id: "brownie", name: "Sizzling Brownie & Ice Cream", description: "Warm brownie, vanilla ice cream, chocolate sauce.", cat: "Cakes & Desserts", craving: "Desserts", rating: "4.8", time: "15 mins", price: 109, veg: true, tag: "Bestseller" },
    { id: "chocolate-cake", name: "Birthday Chocolate Cake", description: "Half-kilo chocolate drip cake for hostel birthdays.", cat: "Cakes & Desserts", craving: "Cakes", rating: "4.7", time: "15 mins", price: 349, veg: true },
    { id: "jalebi", name: "Hot Jalebi", description: "Crisp, syrupy spirals made to order.", cat: "Cakes & Desserts", craving: "Desserts", rating: "4.6", time: "10 mins", price: 49, veg: true },
  ]),
];

const byId = new Map(DISHES.map((dish) => [dish.id, dish]));
export const dish = (id: string) => byId.get(id);
export const outlet = (id: string) => OUTLETS.find((o) => o.id === id);
export const photoOf = (d: Dish) => d.image ?? d.id;
export const POOL_OUTLETS = (["burger", "pizza", "biryani"] as OutletId[]).map((id) => outlet(id)!);

/** Order matters: the first four are the ones in the Figma home screen. */
export const CRAVINGS: { name: string; image: string }[] = [
  { name: "Biryani", image: "biryani" },
  { name: "Pizzas", image: "pizza" },
  { name: "Burgers", image: "feast" },
  { name: "Thalis", image: "thali" },
  { name: "Momos", image: "momos" },
  { name: "Dosa", image: "masala-dosa" },
  { name: "Noodles", image: "hakka" },
  { name: "Rolls", image: "roll" },
  { name: "Parathas", image: "paratha" },
  { name: "Idli", image: "idli" },
  { name: "Fried Rice", image: "fried-rice" },
  { name: "Pasta", image: "pasta" },
  { name: "Sandwiches", image: "sandwich" },
  { name: "Snacks", image: "samosa" },
  { name: "Desserts", image: "brownie" },
  { name: "Cakes", image: "chocolate-cake" },
  { name: "Ice Cream", image: "ice-cream" },
  { name: "Beverages", image: "cold-coffee" },
];

/** Every word must match; a trailing "s" is ignored so "burgers" finds "burger". */
export function searchFood(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean).map((w) => w.replace(/(.{2,})s$/, "$1"));
  const hit = (text: string) => words.every((w) => text.toLowerCase().includes(w));
  return {
    outlets: OUTLETS.filter((o) => hit(`${o.name} ${o.cuisine} ${o.pool?.meal ?? ""}`)),
    dishes: DISHES.filter((d) => hit(`${d.name} ${d.cat} ${d.craving} ${d.description}`)),
  };
}
