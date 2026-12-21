import { useState } from "react";
import { Art } from "../components/Art";
import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { ActionBar, Screen } from "../components/Screen";
import { Banner, card, Chips, Count, Heading, Modal, muted, Pill, primary, Progress, Stars, title } from "../components/ui";
import { DAYS, MEALS } from "../data/campus";
import { earn, notify, useAdda, weekKey } from "../state/store";

const WEEKS = ["This Week", "Last Week", "Overall"] as const;
const same = (a: object, b: object) => JSON.stringify(a) === JSON.stringify(b);

export function MessPoll({ last }: { last: boolean }) {
  const { s, set, nav, toast } = useAdda();
  const [tab, setTab] = useState<(typeof WEEKS)[number]>(last ? "Last Week" : "This Week");
  const [day, setDay] = useState(0);
  const [sent, setSent] = useState(false);
  const overall = tab === "Overall";
  const week = weekKey(tab === "Last Week" ? -1 : 0);
  const ratings = s.ratings[week] || {};
  const feedback = s.feedback[week] || {};
  const rated = Object.keys(ratings).length;
  const voted = s.voted.includes(week);
  const dirty = !same(ratings, s.submittedRatings[week] || {}) || !same(feedback, s.submittedFeedback[week] || {});
  const recap = tab === "Last Week" ? "recap/last" : "recap";

  const submit = () => {
    if (!rated || !dirty || overall) return;
    const low = Object.values(ratings).some((r) => r <= 2);
    set((p) => {
      const next = {
        ...p, voted: voted ? p.voted : [...p.voted, week],
        submittedRatings: { ...p.submittedRatings, [week]: ratings },
        submittedFeedback: { ...p.submittedFeedback, [week]: feedback },
      };
      return notify(voted ? next : earn(next, "Mess Poll Submission", 10, 25),
        low ? "Your vote triggered an Adda Call" : "Mess vote submitted",
        low ? "A low-rated meal is now eligible for a campus pool." : "Your weekly ratings are saved.", low ? "adda" : "recap");
    });
    if (voted) toast("Weekly ratings updated");
    else setSent(true);
  };

  const viewOnly = overall || (voted && !dirty);
  return (
    <Screen title="Mess Poll" footer={viewOnly
      ? <ActionBar label="View Weekly Recap" onClick={() => nav.go(recap)} />
      : <ActionBar label={voted ? "Save Rating Updates" : "Submit Vote"} onClick={submit} disabled={!rated || !dirty} note={voted ? "Your weekly reward has already been earned." : "Earn 25 XP & 10 Adda Coins"} />}>
      <div className="space-y-3">
        <Banner label="HOSTEL J MESS CHECK" heading="Mess Poll" text="Tell us how the mess was this week!" art={<Art type="mess" />} />
        <Chips label="Week" options={WEEKS} value={tab} onChange={setTab} />
        <div><Heading title="Rate Your Mess Meals" /><p className={muted}>{overall ? "Average ratings across your submitted weeks." : "Tap to rate each meal: 1 ★ = Terrible, 5 ★ = Great."}</p></div>
        {!overall && <div className={`${card} space-y-1.5 p-3`}><p className="text-sm font-bold"><Count value={rated} /> of 21 meals rated</p><Progress value={(rated / 21) * 100} /></div>}
        <div role="group" aria-label="Day of the week" className="no-scrollbar flex gap-1 overflow-x-auto pb-1">
          {DAYS.map((d, i) => <button key={d} aria-label={d} aria-pressed={day === i} onClick={() => setDay(i)} className={`min-h-11 min-w-11 flex-1 rounded-lg px-1 text-sm font-bold ${day === i ? "bg-midnight text-white" : "border border-[#e7dfd2] bg-white"}`}>{d.slice(0, 3)}</button>)}
        </div>
        <h3 className={title}>{DAYS[day]}</h3>
        <div className="grid gap-3 lg:grid-cols-3">
          {MEALS[day].map(({ meal, name, id }) => {
            const past = Object.values(s.submittedRatings).map((r) => r[id]).filter(Boolean);
            const value = overall ? (past.length ? Math.round(past.reduce((a, b) => a + b, 0) / past.length) : 0) : ratings[id] || 0;
            return (
              <div key={id} className={`${card} px-3 pt-2.5 pb-1`}>
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-lg bg-[#fff0db] text-rust"><Icon name={meal === "Dinner" ? "pot" : "utensils"} size={17} /></span>
                  <h4 className="text-sm font-extrabold">{meal}</h4>{value > 0 && <Pill>{value}/5</Pill>}
                </div>
                <Stars label={name} value={value} onChange={overall ? undefined : (n) => set((p) => ({ ...p, ratings: { ...p.ratings, [week]: { ...p.ratings[week], [id]: n } } }))} />
                {!overall && (
                  <details className="border-t border-[#f1ebe2]">
                    <summary className="min-h-11 py-2.5 text-sm font-bold text-rust">Meal feedback</summary>
                    <textarea aria-label={`Feedback for ${name}`} placeholder="What could be better?" value={feedback[id] || ""} className="mb-3 w-full rounded-lg border border-[#ded5c8] p-2 text-sm"
                      onChange={(e) => set((p) => ({ ...p, feedback: { ...p.feedback, [week]: { ...p.feedback[week], [id]: e.target.value } } }))} />
                  </details>
                )}
              </div>
            );
          })}
        </div>
        <p className="rounded-xl bg-[#fff0db] p-3 text-sm font-bold text-[#78360d]">Slots rated 1–2 ★ trigger Eat or Escape Adda Calls!</p>
      </div>
      <Modal open={sent} onClose={() => setSent(false)} heading="Vote submitted!">
        <p className={`${muted} mt-1 mb-3`}>You earned 25 XP and 10 Adda Coins. Low-rated meals can now trigger an Adda Call.</p>
        <button className={`${primary} w-full`} onClick={() => nav.go(recap)}>See Weekly Recap</button>
      </Modal>
    </Screen>
  );
}

export function Recap({ last }: { last: boolean }) {
  const { s, nav } = useAdda();
  const mine = s.submittedRatings[weekKey(last ? -1 : 0)] || {};
  const low = MEALS.flat().filter((m) => (mine[m.id] || 6) <= 2);
  const calls = [...new Set(["Wed – Dinner", "Fri – Lunch", ...low.map((m) => m.name)])];
  return (
    <Screen title="Eat or Escape" footer={<ActionBar label="Return to Swiggy Home" onClick={() => nav.reset("swiggy")} />}>
      <div className="space-y-4">
        <Banner label="EAT OR ESCAPE" heading="Weekly Recap" text={`${last ? "Last" : "This"} week’s Mess Poll results · Hostel J`} />
        <div className="grid gap-4 lg:grid-cols-2">
          <section className={`${card} space-y-1 p-3 lg:p-4`}>
            <Heading title="Your weekly feedback" />
            <p className={muted}>{Object.keys(mine).length}/21 meals rated · {low.length} low-rated {low.length === 1 ? "meal" : "meals"}</p>
            <button onClick={() => nav.go(last ? "mess/last" : "mess")} className="flex min-h-11 items-center gap-1 text-sm font-extrabold text-rust">Rate your mess meals <Icon name="arrow" size={16} /></button>
          </section>
          <section className={`${card} space-y-3 p-4 lg:row-span-2`}>
            <Heading title="Dislike Leaderboard" />
            {([["Wed – Dinner", 72], ["Fri – Lunch", 68], ["Tue – Dinner", 56]] as const).map(([name, pct], i) => (
              <div key={name} className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <span className={`grid size-7 place-items-center rounded-full ${["bg-[#f8d584]", "bg-[#e2e6ed]", "bg-[#efc6a9]"][i]}`}>{i + 1}</span>
                  <span>{name}</span><span className="ml-auto">{pct}% {i === 0 ? "· Worst" : ""}</span>
                </div>
                <Progress value={pct} />
              </div>
            ))}
          </section>
          <section className={`${card} p-4`}>
            <Heading title={`Adda Calls Triggered: ${calls.length}`} />
            <div className="mb-2 flex flex-wrap gap-1.5">{calls.map((c) => <Pill key={c}>{c}</Pill>)}</div>
            <p className={muted}>The two featured batches locked & delivered to Hostel J Gate.</p>
            {low.length > 0 && <button onClick={() => nav.go("adda")} className="min-h-11 text-sm font-extrabold text-rust">Explore your new Adda Call →</button>}
          </section>
          <section className={`${card} space-y-2 p-4 lg:col-span-2`}>
            <Heading title="Most Ordered in Adda Calls" />
            {([["biryani", "Biryani Blues", 62], ["pizza", "Domino's Pizza", 38]] as const).map(([photo, name, pct]) => (
              <div key={name} className="flex items-center gap-2.5">
                <Photo name={photo} alt={name} className="size-12 rounded-lg" />
                <div className="flex-1"><div className="mb-1 flex justify-between text-sm font-bold"><span>{name}</span><span>{pct}%</span></div><Progress value={pct} /></div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </Screen>
  );
}
