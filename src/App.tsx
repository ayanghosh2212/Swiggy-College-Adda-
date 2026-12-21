import { DishSheet } from "./components/Dish";
import { DropPicker } from "./components/DropPicker";
import { GAMES } from "./data/campus";
import { dish, outlet } from "./data/menu";
import Arena from "./screens/Arena";
import Basket, { Offers } from "./screens/Basket";
import { Community, Credits, Journey, Leaders, NotFound, Notifications, Profile, Wallet } from "./screens/Club";
import Explore from "./screens/Explore";
import { Game, GameList } from "./screens/Games";
import { MessPoll, Recap } from "./screens/Mess";
import OrderStatus from "./screens/OrderStatus";
import OutletMenu from "./screens/OutletMenu";
import { AddaCall, PoolRoom, Track } from "./screens/Pool";
import { Camera, SnapFeed } from "./screens/Snap";
import Swiggy from "./screens/Swiggy";
import { AddaProvider, useAdda } from "./state/store";

function Current() {
  const { screen, param } = useAdda().nav;
  switch (screen) {
    case "swiggy": return <Swiggy />;
    case "explore": return <Explore />;
    case "offers": return <Offers />;
    case "outlet":
    case "canteen":
    case "rasoi": {
      const place = outlet(screen === "outlet" ? param : screen);
      return place ? <OutletMenu place={place} /> : <NotFound />;
    }
    case "basket": return <Basket />;
    case "order": return <OrderStatus id={param} />;
    case "home": return <Arena />;
    case "adda": return <AddaCall />;
    case "pool": return <PoolRoom />;
    case "track": return <Track community={param === "squad"} />;
    case "mess": return <MessPoll last={param === "last"} />;
    case "recap": return <Recap last={param === "last"} />;
    case "snap": return <SnapFeed param={param} />;
    case "camera": return <Camera />;
    case "wallet": return <Wallet />;
    case "chat": return <Community />;
    case "success": return <Journey />;
    case "profile": return <Profile />;
    case "notifications": return <Notifications />;
    case "leaders": return <Leaders />;
    case "games": return <GameList />;
    case "game": return GAMES[Number(param)] ? <Game index={Number(param)} /> : <NotFound />;
    case "credits": return <Credits />;
    default: return <NotFound />;
  }
}

function Shell() {
  const { nav, toastText, dishId, openDish } = useAdda();
  // Explore keeps its filters while you switch category, so it is keyed by screen only.
  return (
    <>
      <Current key={nav.screen === "explore" ? "explore" : nav.path} />
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-[115px] z-30 flex justify-center px-3.5 lg:bottom-10">
        {toastText && <span key={toastText} className="animate-rise rounded-xl bg-[#202739] px-4 py-3 text-center text-sm font-bold text-white shadow-lg">{toastText}</span>}
      </div>
      <DishSheet item={dish(dishId)} onClose={() => openDish("")} />
      <DropPicker />
    </>
  );
}

export default function App() {
  return <AddaProvider><Shell /></AddaProvider>;
}
