import { useCallback, useEffect, useState } from "react";

/** Hash routes keep deep links, refresh and the phone's back button working on static hosting. */
const read = () => {
  const raw = location.hash.replace(/^#\/?/, "");
  try { return decodeURIComponent(raw) || "swiggy"; } catch { return raw; }
};
const depth = () => (history.state?.depth as number | undefined) ?? 0;

const PARENT: Record<string, string> = {
  rasoi: "home", canteen: "swiggy", leaders: "home", chat: "home", games: "home", game: "games",
  snap: "home", camera: "snap", mess: "home", recap: "home", wallet: "home", adda: "home",
  pool: "adda", track: "pool", success: "home", order: "profile",
};

export type Router = {
  path: string; screen: string; param: string; restored: boolean;
  /** Open a screen on top of the current one. */
  go: (to: string) => void;
  /** Jump to a top-level destination; its back button leads to the parent. */
  reset: (to: string) => void;
  /** Swap the current screen, for tabs and filters inside it. */
  replace: (to: string) => void;
  back: () => void;
};

export function useRouter(): Router {
  const [route, setRoute] = useState(() => ({ path: read(), restored: false }));

  useEffect(() => {
    const sync = () => setRoute({ path: read(), restored: true });
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const push = useCallback((to: string, level: number) => {
    if (read() === to) return;
    history.pushState({ depth: level }, "", `#/${encodeURI(to)}`);
    setRoute({ path: to, restored: false });
  }, []);

  const [screen, param = ""] = route.path.split("/");
  return {
    ...route,
    screen,
    param,
    go: useCallback((to) => push(to, depth() + 1), [push]),
    reset: useCallback((to) => push(to, 0), [push]),
    replace: useCallback((to) => {
      history.replaceState(history.state, "", `#/${encodeURI(to)}`);
      setRoute({ path: to, restored: false });
    }, []),
    back: useCallback(() => {
      if (depth() > 0) history.back();
      else push(PARENT[read().split("/")[0]] ?? "swiggy", 0);
    }, [push]),
  };
}
