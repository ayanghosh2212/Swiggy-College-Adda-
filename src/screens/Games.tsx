import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { Screen } from "../components/Screen";
import { Banner, card, outline, primary, title } from "../components/ui";
import { GAMES } from "../data/campus";
import { earn, today, useAdda } from "../state/store";

const COINS_PER_WIN = 5;
const DAILY_COIN_CAP = 25;

export function GameList() {
  const { s, nav } = useAdda();
  const earnedToday = s.gameCoinDay === today() ? s.gameCoinsToday ?? 0 : 0;
  return (
    <Screen title="Campus Mini-Games">
      <div className="space-y-4">
        <Banner label="THE HOSTEL J ARENA" heading="Campus Mini-Games" text={`Win tough challenges for +10 XP & +${COINS_PER_WIN} coins (${earnedToday}/${DAILY_COIN_CAP} coins today).`} />
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
          {GAMES.map((g, i) => <button key={g.name} onClick={() => nav.go(`game/${i}`)} className={`flex min-h-30 flex-col items-center justify-center gap-2 rounded-[20px] font-extrabold lg:min-h-40 ${g.bg}`}><Icon name={g.icon} size={30} />{g.name}</button>)}
        </div>
        <button className={`${outline} w-full text-rust`} onClick={() => nav.reset("leaders")}>View Leaderboard</button>
      </div>
    </Screen>
  );
}

const HELP = [
  `One shot per round. Solve it right to win +${COINS_PER_WIN} coins & +10 XP.`,
  "Tap two tiles to swap them. Arrange 1, 2, 3, 4.",
  "Find all four pairs of matching shapes.",
  "Score at least 18 runs in 5 balls without getting out.",
];
type Play = { round: number; won: boolean; lost: boolean; win: () => void; lose: () => void };

const MATH_QS = [
  { q: "17 × 8 − 19 = ?", ans: 117, opts: [113, 117, 121, 127] },
  { q: "144 ÷ 12 + 29 = ?", ans: 41, opts: [39, 41, 43, 47] },
  { q: "23 × 6 − 14 = ?", ans: 124, opts: [118, 122, 124, 128] },
  { q: "19 × 7 + 15 = ?", ans: 148, opts: [138, 142, 148, 152] },
  { q: "256 ÷ 8 − 13 = ?", ans: 19, opts: [17, 19, 21, 23] },
];

function MathGame({ round, won, lost, win, lose }: Play) {
  const { q, ans, opts } = MATH_QS[round % MATH_QS.length];
  return (
    <>
      <h3 className={title}>{q}</h3>
      <div className="grid grid-cols-2 gap-2">
        {opts.map((n) => (
          <button key={n} className={`${outline} text-rust`} disabled={won || lost} onClick={() => (n === ans ? win() : lose())}>
            {n}
          </button>
        ))}
      </div>
    </>
  );
}

const PUZZLES = [[4, 2, 1, 3], [3, 4, 2, 1], [2, 4, 3, 1]];

function PuzzleGame({ round, won, lost, win }: Play) {
  const [tiles, setTiles] = useState(PUZZLES[round % PUZZLES.length]);
  const [first, setFirst] = useState<number | null>(null);
  const tap = (i: number) => {
    if (first === null) return setFirst(i);
    if (first === i) return setFirst(null);
    const next = [...tiles];
    [next[first], next[i]] = [next[i], next[first]];
    setTiles(next);
    setFirst(null);
    if (next.join("") === "1234") win();
  };
  return <div className="grid grid-cols-4 gap-2">{tiles.map((t, i) => <button key={i} aria-pressed={first === i} disabled={won || lost} onClick={() => tap(i)} className={`${outline} min-h-16! text-lg! ${first === i ? "bg-ember text-midnight" : "text-rust"}`}>{t}</button>)}</div>;
}

const DECKS = [
  ["▲", "●", "◆", "■", "◆", "▲", "■", "●"],
  ["■", "▲", "●", "◆", "●", "■", "▲", "◆"],
];

function MemoryGame({ round, win }: Play) {
  const cards = DECKS[round % DECKS.length];
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flip = (i: number) => {
    if (!open.length) return setOpen([i]);
    if (cards[open[0]] === cards[i]) {
      const next = [...found, open[0], i];
      setFound(next);
      setOpen([]);
      if (next.length === cards.length) win();
    } else {
      setOpen([open[0], i]);
      timer.current = setTimeout(() => setOpen([]), 500);
    }
  };
  return (
    <div className="grid grid-cols-4 gap-2">{cards.map((c, i) => {
      const up = open.includes(i) || found.includes(i);
      return <button key={i} aria-label={`Card ${i + 1}${up ? ` ${c}` : " hidden"}`} disabled={up || open.length === 2} onClick={() => flip(i)} className={`${outline} min-h-16! text-lg! text-rust`}>{up ? c : "?"}</button>;
    })}</div>
  );
}

function CricketGame({ won, lost, win, lose }: Play) {
  const { toast } = useAdda();
  const [runs, setRuns] = useState(0);
  const [balls, setBalls] = useState(5);
  const shot = () => {
    if (won || lost) return;
    const outcome = ["W", 0, 1, 2, 4, 6][Math.floor(Math.random() * 6)] as "W" | number;
    const left = balls - 1;
    if (outcome === "W") {
      setBalls(left);
      toast("Bowled! Better luck next round.");
      return lose();
    }
    const total = runs + outcome;
    setRuns(total);
    setBalls(left);
    if (total >= 18) return win();
    if (left === 0) return lose();
    toast(outcome === 0 ? "Dot ball!" : outcome === 1 ? "1 run!" : `${outcome} runs!`);
  };
  return (
    <>
      <h3 className={title}>{runs} / 18 runs · {balls} {balls === 1 ? "ball" : "balls"} left</h3>
      <button className={`${primary} w-full`} disabled={won || lost} onClick={shot}>Play a shot</button>
    </>
  );
}

const PLAY = [MathGame, PuzzleGame, MemoryGame, CricketGame];

export function Game({ index }: { index: number }) {
  const { s, set, nav, toast } = useAdda();
  const [round, setRound] = useState(0);
  const [state, setState] = useState<"playing" | "won" | "lost">("playing");
  const [lastCoins, setLastCoins] = useState(0);
  const Play = PLAY[index];
  const day = today();
  const earnedToday = s.gameCoinDay === day ? s.gameCoinsToday ?? 0 : 0;

  const win = () => {
    if (state !== "playing") return;
    const coins = earnedToday + COINS_PER_WIN <= DAILY_COIN_CAP ? COINS_PER_WIN : 0;
    setLastCoins(coins);
    setState("won");
    set((p) => {
      const prevToday = p.gameCoinDay === day ? p.gameCoinsToday ?? 0 : 0;
      const award = prevToday + COINS_PER_WIN <= DAILY_COIN_CAP ? COINS_PER_WIN : 0;
      return earn(
        { ...p, gameWins: p.gameWins + 1, gameCoinDay: day, gameCoinsToday: prevToday + award },
        `Arena · ${GAMES[index].name}`, award, 10,
      );
    });
    toast(coins ? `+10 XP and +${coins} Adda Coins` : "+10 XP (daily coin cap reached)");
  };
  const lose = () => {
    if (state !== "playing") return;
    setState("lost");
    toast("Round lost. Try again!");
  };
  const replay = () => { setRound(round + 1); setState("playing"); };
  return (
    <Screen title={GAMES[index].name} width="narrow">
      <div className="space-y-4">
        <Banner label="CAMPUS MINI-GAMES" heading={GAMES[index].name} text={`${HELP[index]} (${earnedToday}/${DAILY_COIN_CAP} coins today)`} />
        <div className={`${card} space-y-3 p-4`}>
          <Play key={round} round={round} won={state === "won"} lost={state === "lost"} win={win} lose={lose} />
          {state === "won" && (
            <div className="animate-enter space-y-2">
              <p role="status" className="text-sm font-extrabold text-[#176f49]">
                {lastCoins ? `Challenge complete! +10 XP · +${lastCoins} Coins` : `Challenge complete! +10 XP · Daily coin cap (${DAILY_COIN_CAP}/${DAILY_COIN_CAP}) reached`}
              </p>
              <button className={`${primary} w-full`} onClick={replay}>Play again</button>
            </div>
          )}
          {state === "lost" && (
            <div className="animate-enter space-y-2">
              <p role="status" className="text-sm font-extrabold text-rust">Not this time — no coins earned.</p>
              <button className={`${primary} w-full`} onClick={replay}>Retry challenge</button>
            </div>
          )}
        </div>
        <button className={`${outline} w-full text-rust`} onClick={() => nav.reset("leaders")}>View Leaderboard</button>
      </div>
    </Screen>
  );
}
