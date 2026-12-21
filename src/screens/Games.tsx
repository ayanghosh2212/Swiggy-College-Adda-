import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { Screen } from "../components/Screen";
import { Banner, card, outline, primary, title } from "../components/ui";
import { GAMES } from "../data/campus";
import { earn, useAdda } from "../state/store";

export function GameList() {
  const { nav } = useAdda();
  return (
    <Screen title="Campus Mini-Games">
      <div className="space-y-4">
        <Banner label="THE HOSTEL J ARENA" heading="Campus Mini-Games" text="Take a study break and earn 20 XP + 5 coins per win." />
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
          {GAMES.map((g, i) => <button key={g.name} onClick={() => nav.go(`game/${i}`)} className={`flex min-h-30 flex-col items-center justify-center gap-2 rounded-[20px] font-extrabold lg:min-h-40 ${g.bg}`}><Icon name={g.icon} size={30} />{g.name}</button>)}
        </div>
        <button className={`${outline} w-full text-rust`} onClick={() => nav.reset("leaders")}>View Leaderboard</button>
      </div>
    </Screen>
  );
}

const HELP = ["+20 XP for the correct answer.", "Tap two tiles to swap them. Arrange 1, 2, 3.", "Find the three pairs of matching shapes.", "Tabletop cricket: score at least 12 runs."];
type Play = { round: number; won: boolean; win: () => void };

function MathGame({ round, won, win }: Play) {
  const { toast } = useAdda();
  const odd = round % 2 === 1;
  const answer = odd ? 24 : 42;
  return (
    <>
      <h3 className={title}>{odd ? "8 × 3 = ?" : "7 × 6 = ?"}</h3>
      <div className="grid grid-cols-2 gap-2">{(odd ? [23, 24, 26, 28] : [31, 36, 42, 49]).map((n) => <button key={n} className={`${outline} text-rust`} disabled={won} onClick={() => (n === answer ? win() : toast("Not quite. Try again!"))}>{n}</button>)}</div>
    </>
  );
}

function PuzzleGame({ round, won, win }: Play) {
  const [tiles, setTiles] = useState(round % 2 ? [3, 2, 1] : [2, 1, 3]);
  const [first, setFirst] = useState<number | null>(null);
  const tap = (i: number) => {
    if (first === null) return setFirst(i);
    const next = [...tiles];
    [next[first], next[i]] = [next[i], next[first]];
    setTiles(next);
    setFirst(null);
    if (next.join("") === "123") win();
  };
  return <div className="grid grid-cols-3 gap-2">{tiles.map((t, i) => <button key={i} aria-pressed={first === i} disabled={won} onClick={() => tap(i)} className={`${outline} min-h-16! text-lg! ${first === i ? "bg-ember" : "text-rust"}`}>{t}</button>)}</div>;
}

function MemoryGame({ round, win }: Play) {
  const cards = round % 2 ? ["▲", "●", "●", "◆", "▲", "◆"] : ["▲", "●", "◆", "▲", "◆", "●"];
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
      timer.current = setTimeout(() => setOpen([]), 650);
    }
  };
  return (
    <div className="grid grid-cols-3 gap-2">{cards.map((c, i) => {
      const up = open.includes(i) || found.includes(i);
      return <button key={i} aria-label={`Card ${i + 1}${up ? ` ${c}` : " hidden"}`} disabled={up || open.length === 2} onClick={() => flip(i)} className={`${outline} min-h-16! text-lg! text-rust`}>{up ? c : "?"}</button>;
    })}</div>
  );
}

function CricketGame({ won, win }: Play) {
  const { toast } = useAdda();
  const [runs, setRuns] = useState(0);
  const shot = () => {
    const n = [2, 4, 1, 6][Math.floor(Math.random() * 4)];
    setRuns(runs + n);
    if (runs + n >= 12) win();
    else toast(n === 1 ? "1 run!" : `${n} runs!`);
  };
  return <><h3 className={title}>{runs} / 12 runs</h3><button className={`${primary} w-full`} disabled={won} onClick={shot}>Play a shot</button></>;
}

const PLAY = [MathGame, PuzzleGame, MemoryGame, CricketGame];

export function Game({ index }: { index: number }) {
  const { set, nav, toast } = useAdda();
  const [round, setRound] = useState(0);
  const [won, setWon] = useState(false);
  const Play = PLAY[index];
  const win = () => {
    if (won) return;
    setWon(true);
    set((p) => earn({ ...p, gameWins: p.gameWins + 1 }, `Arena · ${GAMES[index].name}`, 5, 20));
    toast("+20 XP and +5 Adda Coins");
  };
  return (
    <Screen title={GAMES[index].name} width="narrow">
      <div className="space-y-4">
        <Banner label="CAMPUS MINI-GAMES" heading={GAMES[index].name} text={HELP[index]} />
        <div className={`${card} space-y-3 p-4`}>
          <Play key={round} round={round} won={won} win={win} />
          {won && <div className="animate-enter space-y-2"><p role="status" className="text-sm font-extrabold text-[#176f49]">Challenge complete! +20 XP · +5 Coins</p><button className={`${primary} w-full`} onClick={() => { setRound(round + 1); setWon(false); }}>Play again</button></div>}
        </div>
        <button className={`${outline} w-full text-rust`} onClick={() => nav.reset("leaders")}>View Leaderboard</button>
      </div>
    </Screen>
  );
}
