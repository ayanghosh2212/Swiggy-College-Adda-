import { STREAK_MILESTONES } from "../data/campus";
import { streakOf, useAdda } from "../state/store";
import { Icon } from "./Icon";
import { card, Heading, muted, Pill, primary, Progress } from "./ui";

export function StreakMilestones() {
  const { s, claimStreak } = useAdda();
  const streak = streakOf(s);
  const claimed = s.claimedStreaks ?? [];
  const next = STREAK_MILESTONES.find((m) => streak < m.day);
  const pct = next ? Math.min(100, (streak / next.day) * 100) : 100;

  return (
    <section className="space-y-3">
      <Heading title="Streak Milestones" />
      <div className={`${card} space-y-2 p-3 text-sm`}>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-extrabold text-rust">
            <Icon name="flame" size={16} fill /> {streak}-day streak
          </span>
          <span className={muted}>
            {next ? `${next.day - streak} days to Day ${next.day}` : "All milestones unlocked"}
          </span>
        </div>
        <Progress value={pct} />
        {next && <p className={muted}>Next reward: <strong className="text-ink">{next.title}</strong></p>}
      </div>
      <div className="grid gap-3">
        {STREAK_MILESTONES.map((m) => {
          const isClaimed = claimed.includes(m.day);
          const unlocked = streak >= m.day;
          return (
            <article key={m.day} className={`${card} flex flex-col gap-2 p-3 ${isClaimed ? "border-[#b9e2ca]! bg-[#f4fbf7]!" : unlocked ? "border-[#f3bc84]! bg-[#fff9f2]!" : ""}`}>
              <div className="flex items-start gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${isClaimed ? "bg-[#dff4e7] text-leaf" : unlocked ? "bg-[#ffe5c8] text-rust" : "bg-[#f3eee7] text-muted"}`}>
                  <Icon name={isClaimed ? "check" : m.icon} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Pill className={unlocked ? "" : "bg-[#f3eee7]! text-[#5f5a53]!"}>Day {m.day}</Pill>
                    {isClaimed && <Pill className="bg-[#dff4e7]! text-leaf!">Claimed</Pill>}
                  </div>
                  <h3 className="mt-1 text-sm font-extrabold">{m.title}</h3>
                  <p className={muted}>{m.text}</p>
                </div>
              </div>
              {!isClaimed && (
                unlocked ? (
                  <button className={`${primary} w-full`} onClick={() => claimStreak(m.day)}>
                    Claim Day {m.day} Reward
                  </button>
                ) : (
                  <div className="space-y-1">
                    <Progress value={Math.min(100, (streak / m.day) * 100)} />
                    <p className="text-xs font-semibold text-muted">{streak} / {m.day} days · {m.day - streak} days left</p>
                  </div>
                )
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
