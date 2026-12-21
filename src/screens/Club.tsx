import { useEffect, useRef, useState } from "react";
import { Art } from "../components/Art";
import { Avatar } from "../components/Avatar";
import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { ActionBar, Screen } from "../components/Screen";
import { Stats } from "../components/Stats";
import { Banner, card, Chips, eyebrow, Heading, IconButton, Modal, muted, outline, Pill, primary, title } from "../components/ui";
import { CHATTER, PERK, PERKS } from "../data/campus";
import credits from "../data/credits.json";
import { outlet } from "../data/menu";
import { clock, rupees, useAdda, weekKey } from "../state/store";

export function Wallet() {
  const { s, nav, claim, one } = useAdda();
  const status = [
    s.poolPassLeft ? `${s.poolPassLeft} free pool deliveries left` : "Used up",
    s.biryaniVoucher ? "Ready for your next Biryani Blues pool" : "Used on your pool order",
    one ? `Active until ${new Date(s.oneUntil).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · code SWIGGYONE` : "Trial ended",
  ];
  return (
    <Screen title="Adda Wallet" footer={<ActionBar label="Redeem & Order" onClick={() => nav.go("canteen")} />}>
      <div className="space-y-4">
        <Banner label="CAMPUS PERKS" heading="Adda Rewards & Wallet" text="Earn coins by voting, pooling & playing with Hostel J." art={<Art type="wallet" />} />
        <Stats />
        <div className={`${card} flex flex-wrap items-center justify-between gap-2 p-3 text-sm`}><Pill>Level 4 · Explorer</Pill><strong>{s.coins.toLocaleString("en-IN")} coins = ₹{(s.coins / 100).toFixed(2)}</strong></div>
        <Heading title="Redeemable Campus Perks" />
        <div className="grid gap-4 lg:grid-cols-3">
          {PERKS.map((p, i) => {
            const claimed = s.claimed.includes(i);
            return (
              <article key={p.name} className={`${card} flex flex-col p-3`}>
                <div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff0dc] text-rust"><Icon name={p.icon} /></span>
                  <div><h3 className="text-sm font-extrabold">{p.name}</h3><p className={muted}>{p.text}</p>{claimed && <p className="text-sm font-semibold text-leaf">{status[i]}</p>}</div></div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                  <Pill><Icon name="coins" size={14} /> {p.cost.toLocaleString("en-IN")} Coins</Pill>
                  <button className={primary} disabled={claimed || s.coins < p.cost} onClick={() => claim(i)}>{claimed ? "Claimed" : s.coins < p.cost ? "Not enough coins" : "Claim"}</button>
                </div>
                {i === PERK.one && !claimed && <p className="mt-2 text-sm text-muted">Works in your basket as soon as you claim it.</p>}
              </article>
            );
          })}
        </div>
        <Heading title="Recent Activity" />
        <div className={`${card} divide-y divide-line px-3`}>
          {s.activity.map((a, i) => <div key={i} className="py-2.5 text-sm"><b>{a.name}</b><p className={muted}>{a.coins >= 0 ? "+" : ""}{a.coins} coins · +{a.xp} XP</p></div>)}
        </div>
      </div>
    </Screen>
  );
}

export function Community() {
  const { s, set, nav, toast, squad } = useAdda();
  const [text, setText] = useState("");
  const [clip, setClip] = useState("");
  const [emoji, setEmoji] = useState(false);
  const [poll, setPoll] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const sent = useRef(s.messages.length);
  useEffect(() => {
    if (s.messages.length > sent.current) end.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    sent.current = s.messages.length;
  }, [s.messages.length]);

  const send = () => {
    const body = [text.trim(), clip && `Attachment: ${clip}`].filter(Boolean).join("\n");
    if (!body) return;
    set((p) => ({ ...p, messages: [...p.messages, { name: "You", place: "Hostel J", text: body, time: clock(), n: 0 }] }));
    setText(""); setClip(""); setEmoji(false);
  };
  const live = [
    { name: "Midnight Biryani Squad", text: squad === 3 ? "5/5 Locked · Delivered" : "5/5 Locked · On the way · 12:05 AM", icon: "moon", open: () => nav.go("track/squad") },
    { name: "Mess Poll Alert: Wed Dinner 72%", text: "Most disliked meal · Vote & Pool", icon: "poll", open: () => nav.go("mess") },
    { name: "Weekend Feast Poll", text: s.weekend ? `You voted for ${s.weekend}` : "32 students voting · 8 votes pending", icon: "utensils", open: () => setPoll(true) },
  ];
  return (
    <Screen title="Hostel J Community" tabs footer={
      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="shrink-0 border-t border-[#ece5da] bg-cream px-2 py-1.5">
        <div className="mx-auto space-y-1 lg:max-w-[912px]">
          {emoji && <div className="flex animate-enter justify-center">{["🙂", "🍕", "🍜", "🔥", "🙌"].map((e) => <button key={e} type="button" aria-label={`Add ${e}`} onClick={() => { setText((t) => t + e); setEmoji(false); }} className="size-11">{e}</button>)}</div>}
          {clip && <button type="button" className="min-h-11 px-2 text-sm font-bold text-rust" onClick={() => setClip("")}>Remove {clip} ×</button>}
          <div className="flex items-center gap-1">
            <IconButton name="smile" label="Choose an emoji" onClick={() => setEmoji(!emoji)} className="text-rust" />
            <IconButton name="clip" label="Attach a file name" onClick={() => file.current?.click()} className="text-rust" />
            <input ref={file} type="file" hidden onChange={(e) => { setClip(e.target.files?.[0]?.name || ""); e.target.value = ""; }} />
            <input value={text} maxLength={500} onChange={(e) => setText(e.target.value)} placeholder="Message Hostel J…" aria-label="Message Hostel J" className="min-h-11 min-w-0 flex-1 rounded-full border border-[#e3d9cc] bg-white px-3 text-sm" />
            <button aria-label="Send message" disabled={!text.trim() && !clip} className="grid size-11 shrink-0 place-items-center rounded-full bg-ember text-midnight disabled:bg-[#e7e0d7]"><Icon name="send" size={18} /></button>
          </div>
        </div>
      </form>
    }>
      <div className="space-y-4 lg:grid lg:grid-cols-[340px_1fr] lg:items-start lg:gap-6 lg:space-y-0">
        <div className="space-y-4 lg:sticky lg:top-0">
          <div className="relative isolate overflow-hidden rounded-[20px] bg-midnight p-4 text-white lg:pt-28">
            <Photo name="campus" position="50% 25%" alt="NIT Jamshedpur administrative building" className="absolute! inset-0 -z-20" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#101522] via-[#101522b8] to-[#10152230] lg:bg-linear-to-t lg:via-[#101522d0] lg:to-[#10152220]" />
            <p className={`${eyebrow} text-[#ffc284]`}>NIT JAMSHEDPUR · HOSTEL J</p><h2 className={`${title} mt-1`}>Hostel J Community Chat</h2><p className="mt-1 text-sm text-[#e4e6ee]">Pool orders, share mess reviews & plan midnight drops.</p>
          </div>
          <div><Heading title="Live Squad Activities" />
            <div className="space-y-2">{live.map((l) => (
              <button key={l.name} onClick={l.open} className={`${card} flex min-h-[62px] w-full items-center gap-2.5 p-2.5 text-left text-sm`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fff0dc] text-rust"><Icon name={l.icon} size={18} /></span>
                <span className="flex-1"><strong className="block">{l.name}</strong><span className="text-muted">{l.text}</span></span><Icon name="chevron" size={17} />
              </button>
            ))}</div></div>
        </div>
        <div className="space-y-3">
          <Heading title="Live Campus Chatter" />
          {[...CHATTER, ...s.messages].map((m, i) => {
            const me = m.name === "You";
            return (
              <article key={i} className={`flex items-start gap-2 text-sm ${me ? "animate-enter flex-row-reverse" : ""}`}><Avatar n={m.n} />
                <div className={`max-w-[85%] rounded-[16px] px-3 py-2 ${me ? "bg-[#fff0dc]" : "border border-[#eee9e0] bg-white shadow-[0_2px_8px_#291c0e06]"}`}>
                  <p className="flex flex-wrap items-baseline gap-x-2"><b>{m.name}</b><span className="text-[#645b51]">{m.place}</span></p>
                  <p className="mt-0.5 whitespace-pre-line wrap-anywhere">{m.text}</p><p className="mt-1 text-right text-[#645b51]">{m.time}</p>
                </div>
              </article>
            );
          })}
          <div ref={end} />
          <button className={`${outline} w-full text-rust`} onClick={() => nav.go("adda")}>Start Hostel Pool <Icon name="arrow" size={16} /></button>
          <p className={`${muted} text-center`}>Messages stay on this device in the demo.</p>
        </div>
      </div>
      <Modal open={poll} onClose={() => setPoll(false)} heading="Weekend Feast Poll">
        <p className={`${muted} mt-1 mb-3`}>What should Hostel J order this Sunday?</p>
        <div className="mb-3"><Chips label="Weekend feast" options={["Biryani", "Chinese"]} value={s.weekend} onChange={(v) => { set((p) => ({ ...p, weekend: v })); toast(`Vote for ${v} saved`); }} /></div>
        <button className={`${primary} w-full`} onClick={() => setPoll(false)}>Done</button>
      </Modal>
    </Screen>
  );
}

export function Journey() {
  const { s, nav } = useAdda();
  const voted = s.voted.includes(weekKey());
  const delivered = s.deliveries > 0;
  const steps: [string, boolean][] = [["Voted Mess Polls", voted], ["Triggered or joined an Adda Call", s.members > 0], ["Order pooled (5/5 locked)", s.members === 5 || delivered], ["Delivered to Hostel J Gate", delivered]];
  const tiles = [
    ["Mess Polls Voted", `${Object.keys(s.submittedRatings[weekKey()] || {}).length}/21 voted`, voted ? "25 XP earned" : "Rate your weekly meals", "poll"],
    ["Adda Calls Joined", `${s.orders.filter((o) => o.title.includes("Campus Pool")).length} confirmed`, s.members ? outlet(s.restaurant)?.name ?? "" : "Find your midnight squad", "users"],
    ["Coins & XP", `${s.coins} coins · ${s.xp.toLocaleString("en-IN")} XP`, "Level 4 – Campus Explorer", "coins"],
    ["Next Scheduled Drop", "11:30 PM", "Hostel J Gate", "clock"],
  ];
  return (
    <Screen title="Campus Journey" footer={<ActionBar label="Back to Swiggy Home" onClick={() => nav.reset("swiggy")} />}>
      <div className="space-y-4">
        <Banner label="YOUR CAMPUS FOOD CLUB" heading="All Set for Hostel J!" text="Your campus food, mess polls, pooling & rewards hub is ready." art={<Art type="success" />} />
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
          {tiles.map(([name, value, text, icon]) => <article key={name} className={`${card} space-y-1 p-3 text-sm`}><span className="mb-1.5 block text-rust"><Icon name={icon} /></span><h3 className="font-extrabold">{name}</h3><p className="font-bold">{value}</p><p className={muted}>{text}</p></article>)}
        </div>
        <section className={`${card} space-y-2 p-4 text-sm`}>
          <Heading title="Weekly Campus Journey Recap" />
          {steps.map(([name, ok]) => <p key={name} className="flex items-center gap-2"><span className={ok ? "text-[#176748]" : "text-[#746a60]"}><Icon name={ok ? "check" : "clock"} size={17} /></span>{name}<span className="sr-only">{ok ? "done" : "not done yet"}</span></p>)}
          <p className="pt-2 font-bold text-rust">{steps.filter(([, ok]) => ok).length} of 4 milestones completed!</p>
        </section>
        <div className="grid grid-cols-2 gap-2"><button className={`${outline} text-rust`} onClick={() => nav.go("games")}>Explore Arena</button><button className={`${outline} text-rust`} onClick={() => nav.reset("chat")}>Community Chat</button></div>
      </div>
    </Screen>
  );
}

export function Profile() {
  const { s, nav } = useAdda();
  return (
    <Screen title="Student Profile">
      <div className="space-y-4">
        <div className={`${card} flex items-center gap-3 p-4`}><Avatar size={62} /><div><h2 className={title}>Aarav Sharma</h2><p className={muted}>Hostel J, NIT Jamshedpur</p><Pill>Level 4 · Campus Explorer</Pill></div></div>
        <Stats />
        <Heading title="Achievements" />
        <button onClick={() => nav.go("success")} className={`${card} flex min-h-14 w-full items-center justify-between p-3 text-left text-sm font-extrabold`}>Weekly Campus Journey <Icon name="chevron" size={17} /></button>
        <Heading title="Order History" />
        <div className={`${card} divide-y divide-line px-4 text-sm`}>
          {s.orders.map((o, i) => o.id
            ? <button key={o.id} onClick={() => nav.go(`order/${o.id}`)} className="flex min-h-14 w-full items-center gap-3 py-3 text-left"><span className="flex-1">{o.title}<span className="block font-semibold text-leaf">{o.stage === 3 ? "Delivered" : "Track this order"}</span></span><strong>{rupees(o.total)}</strong><Icon name="chevron" size={16} /></button>
            : <div key={i} className="flex min-h-14 items-center justify-between gap-2 py-3"><span>{o.title}</span><strong>{rupees(o.total)}</strong></div>)}
          {!s.orders.length && <p className="py-3">No orders yet. Your next order will appear here.</p>}
        </div>
        <button className={`${primary} w-full lg:mx-auto lg:max-w-[440px]`} onClick={() => nav.go("canteen")}>Browse Night Canteen</button>
      </div>
    </Screen>
  );
}

export function Notifications() {
  const { s, set, nav, toast } = useAdda();
  const read = () => set((p) => ({ ...p, unread: false }));
  return (
    <Screen title="Notifications" width="narrow">
      <div className="space-y-3">
        <div className="flex justify-between gap-2"><Heading title="Your Adda updates" /><button onClick={() => { read(); toast("Notifications marked as read"); }} className="min-h-11 text-sm font-bold text-rust">Mark all read</button></div>
        {s.notifications.map((n, i) => (
          <button key={i} onClick={() => { read(); nav.go(n.to); }} className={`${card} flex min-h-14 w-full items-center gap-3 p-3 text-left text-sm`}>
            <span className="text-rust"><Icon name="bell" /></span><span className="flex-1"><strong>{n.title}</strong><span className={`block ${muted}`}>{n.text}</span></span><Icon name="chevron" size={16} />
          </button>
        ))}
      </div>
    </Screen>
  );
}

const METRICS = ["XP", "Coins", "Participation", "Streak"] as const;
const RIVALS = [
  { n: 1, name: "Aditi Kapoor", XP: 1860, Coins: 620, Participation: 12, Streak: 7 },
  { n: 3, name: "Arjun Mehta", XP: 1485, Coins: 538, Participation: 9, Streak: 5 },
  { n: 2, name: "Rohan Singh", XP: 1310, Coins: 502, Participation: 8, Streak: 4 },
  { n: 4, name: "Neha Verma", XP: 980, Coins: 340, Participation: 5, Streak: 2 },
];

export function Leaders() {
  const { s, nav } = useAdda();
  const [by, setBy] = useState<(typeof METRICS)[number]>("XP");
  const board = [...RIVALS, { n: 0, name: "Aarav Sharma (You)", XP: s.xp, Coins: s.coins, Participation: s.gameWins + s.voted.length + s.orders.length, Streak: 3 }].sort((a, b) => b[by] - a[by]);
  return (
    <Screen title="Leaderboard" tabs width="narrow">
      <div className="space-y-4">
        <Banner label="THE HOSTEL J ARENA" heading="Campus Leaderboard" text="The hostel’s most active foodies, voters and players." />
        <Chips label="Rank by" options={METRICS} value={by} onChange={setBy} />
        <ol className={`${card} divide-y divide-line px-3 text-sm`}>
          {board.map((p, i) => <li key={p.n} className={`flex min-h-[62px] items-center gap-2 ${p.n === 0 ? "-mx-3 bg-[#fff8ef] px-3" : ""}`}><span className="w-5 font-extrabold text-rust">{i + 1}</span><Avatar n={p.n} /><strong className="flex-1">{p.name}</strong><span className="font-bold tabular-nums">{p[by].toLocaleString("en-IN")}{by === "Streak" ? " days" : ""}</span></li>)}
        </ol>
        <button className={`${primary} w-full`} onClick={() => nav.go("games")}>Play and earn XP</button>
      </div>
    </Screen>
  );
}

export function Credits() {
  return (
    <Screen title="Photo credits" width="narrow">
      <div className="space-y-4 text-sm">
        <p className={muted}>Every food and campus picture in this app is a real photograph. The ones below are shared under Creative Commons and were resized for the app. Other photos come from Unsplash contributors or the original Figma design.</p>
        <ul className={`${card} divide-y divide-line px-3`}>
          {credits.map((c) => (
            <li key={c.photo} className="flex items-center gap-3 py-2.5"><Photo name={c.photo} className="size-12 shrink-0 rounded-lg" />
              <p className="min-w-0 wrap-anywhere"><a href={c.source} target="_blank" rel="noreferrer" className="font-semibold text-rust underline">{c.title}</a><span className="block text-muted">{c.by} · <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline">{c.license.toUpperCase().replace(/^BY/, "CC BY")}</a></span></p></li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

export function NotFound() {
  const { nav } = useAdda();
  return <Screen title="Page not found" width="narrow"><div className={`${card} space-y-3 p-5 text-center`}><p>This page doesn’t exist.</p><button className={`${primary} w-full`} onClick={() => nav.reset("swiggy")}>Go to Swiggy Home</button></div></Screen>;
}
