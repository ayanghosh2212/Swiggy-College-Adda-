import { useEffect, useRef, useState } from "react";
import { Avatar } from "../components/Avatar";
import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { ActionBar, Screen } from "../components/Screen";
import { card, Chips, Count, eyebrow, IconButton, Modal, muted, outline, Pill, primary, Stars } from "../components/ui";
import { BITES, STORIES, STREAK_MILESTONES, type Bite } from "../data/campus";
import { earn, streakOf, today, useAdda } from "../state/store";

/** Param is "mine" for the My Bites tab, or "posted" / "posted-streak" right after a post. */
export function SnapFeed({ param }: { param: string }) {
  const { s, set, nav } = useAdda();
  const [feed, setFeed] = useState(param ? "My Bites" : "Friends");
  const [meal, setMeal] = useState("All meals");
  const [story, setStory] = useState<Bite | null>(null);
  const streak = streakOf(s);
  const nextMilestone = STREAK_MILESTONES.find((m) => streak < m.day);
  const list = (feed === "My Bites" ? s.bites : [...s.bites, ...BITES]).filter((b) => meal === "All meals" || b.meal === meal);
  const closePosted = () => nav.replace("snap/mine");

  return (
    <Screen title="Snap Bite" footer={<ActionBar label="Snap Your Bite" onClick={() => nav.go("camera")} />}>
      <div className="space-y-3.5">
        <div className="relative isolate overflow-hidden rounded-[22px] bg-midnight p-4 text-white lg:p-7">
          <span aria-hidden="true" className="absolute -top-7 -right-5 -z-10 grid size-32 rotate-[-16deg] place-items-center rounded-[32px] border border-[#5c473c] bg-[#352e36] pt-9 pr-6 text-[#ffc48b]"><Icon name="camera" size={42} /></span>
          <p className={`${eyebrow} text-[#ffc48b]`}>THE HOSTEL J PHOTO CLUB</p>
          <h2 className="type-hero mt-1">Snap Bite</h2>
          <p className="text-sm text-[#fff0db]">Eat. Snap. Streak. Repeat.</p>
        </div>
        <div className={`${card} grid grid-cols-3 divide-x divide-[#efe4d8] py-3 text-center text-sm`}>
          {[["flame", "", streak, "", "Day Streak"], ["bolt", "", s.xp, "", "XP"], ["trophy", "Top ", 8, "%", "Hostel J"]].map(([icon, pre, value, post, label]) => (
            <div key={label}><span className="flex items-center justify-center gap-0.5 font-extrabold text-rust"><Icon name={String(icon)} size={14} />{pre}<Count value={Number(value)} />{post}</span><span className="font-medium">{label}</span></div>
          ))}
        </div>
        <button onClick={() => nav.go("wallet")} className={`${card} flex min-h-14 w-full items-center gap-3 p-3 text-left text-sm`}>
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0dc] text-rust"><Icon name="flame" size={19} fill /></span>
          <span className="min-w-0 flex-1">
            <strong className="block">{nextMilestone ? `Day ${nextMilestone.day}: ${nextMilestone.title}` : "All streak milestones unlocked"}</strong>
            <span className={muted}>{nextMilestone ? `${streak}/${nextMilestone.day} days · Tap to view all milestones` : "Tap to view your rewards"}</span>
          </span>
          <Icon name="chevron" size={16} />
        </button>
        <div aria-label="Campus stories" role="group" className="no-scrollbar flex gap-2 overflow-x-auto py-1">
          <button onClick={() => nav.go("camera")} className="flex min-w-[60px] flex-col items-center gap-1 rounded-xl text-center text-sm font-semibold">
            <span className="grid size-[54px] place-items-center rounded-full border border-dashed border-rust bg-[#ffedda] text-rust"><Icon name="plus" /></span>Add Snap
          </button>
          {STORIES.map((p) => (
            <button key={p.name} onClick={() => setStory(BITES.find((b) => b.avatar === p.n) ?? null)} className="flex min-w-[59px] flex-col items-center gap-1 rounded-xl text-center text-sm font-semibold">
              <span className="rounded-full border-2 border-[#ed741c] p-[2px]"><Avatar n={p.n} size={46} /></span>{p.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <Chips label="Feed view" options={["Friends", "My Bites"]} value={feed} onChange={setFeed} />
          <label className="flex min-h-11 items-center gap-1 rounded-full border border-[#e7d9cb] bg-white px-2 text-sm font-bold"><Icon name="pin" size={15} />
            <select aria-label="Hostel J meal filter" className="max-w-[108px] bg-transparent" value={meal} onChange={(e) => setMeal(e.target.value)}><option value="All meals">Hostel J</option><option>Mess</option><option>Swiggy Order</option></select>
          </label>
        </div>
        {!list.length && <div className={`${card} space-y-2 p-4 text-center`}><p className="text-sm">No bites in this view yet.</p><button className={`${outline} mx-auto text-rust`} onClick={() => nav.go("camera")}>Post a bite</button></div>}
        <div className="grid gap-3.5 md:grid-cols-2 lg:gap-5">
          {list.map((b) => {
            const lit = s.fired.includes(b.id);
            return (
              <article key={b.id} className={`${card} overflow-hidden`}>
                <div className="flex items-center gap-2.5 p-3"><Avatar n={b.avatar} />
                  <div className="min-w-0 flex-1 text-sm"><h3 className="font-extrabold">{b.author}{b.mine ? " (You)" : ""}</h3><p className="text-[#65574d]">{b.time} · Hostel J</p></div><Pill>{b.meal}</Pill></div>
                <Photo name={b.photo} alt={`${b.author}’s meal`} className="h-[195px] w-full lg:h-[250px]" />
                <div className="flex items-start justify-between gap-1 p-3 text-sm">
                  <div className="min-w-0"><p className="flex items-center gap-1 font-bold text-rust"><Icon name="star" size={15} fill /> {b.stars}/5 meal rating</p>{b.caption && <p className="mt-1 wrap-anywhere">{b.caption}</p>}</div>
                  <button aria-label={`Fire reaction for ${b.author}'s snap`} aria-pressed={lit} onClick={() => set((p) => ({ ...p, fired: lit ? p.fired.filter((f) => f !== b.id) : [...p.fired, b.id] }))}
                    className={`flex min-h-11 shrink-0 items-center gap-1 rounded-full border px-2.5 font-bold text-rust ${lit ? "border-[#ed8b42] bg-[#ffe3c6]" : "border-[#eedccd]"}`}><Icon name="flame" fill={lit} size={17} /><Count value={b.fire + (lit ? 1 : 0)} /></button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <Modal open={!!story} onClose={() => setStory(null)} heading={`${story?.author ?? "Campus"}’s Bite`}>
        {story && <Photo name={story.photo} alt={`${story.author}’s meal`} className="h-44 w-full rounded-xl" eager />}
        <p className={`${muted} mt-2 mb-3`}>{story?.caption}</p>
        <button className={`${primary} w-full`} onClick={() => setStory(null)}>Back to feed</button>
      </Modal>
      <Modal open={param.startsWith("posted")} onClose={closePosted} heading="Snap posted!">
        <span className="mx-auto my-2 grid size-16 animate-pop place-items-center rounded-full bg-[#c5efd1] text-[#175332]"><Icon name="check" size={36} /></span>
        <p className={`${muted} mt-1 mb-3`}>{param === "posted-streak" ? "Your bite is live in My Bites and today counted toward your streak (+5 XP)." : "Your bite is saved in My Bites. A streak counts at most once per day."}</p>
        <button className={`${primary} w-full`} onClick={closePosted}>See My Bites</button>
      </Modal>
    </Screen>
  );
}

/** Shrinks to 600px so posted snaps fit in localStorage. */
function shrink(source: CanvasImageSource, w: number, h: number) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 600 / Math.max(w, h));
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx || !w || !h) return "";
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.72);
}

export function Camera() {
  const { s, set, nav, toast } = useAdda();
  const [photo, setPhoto] = useState("");
  const [live, setLive] = useState(false);
  const [front, setFront] = useState(false);
  const [flash, setFlash] = useState(false);
  const [flashes, setFlashes] = useState(0);
  const [status, setStatus] = useState("");
  const [meal, setMeal] = useState("Mess");
  const [stars, setStars] = useState(0);
  const [caption, setCaption] = useState("");
  const [keep, setKeep] = useState(true);
  const [posting, setPosting] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sample = front ? "margherita" : meal === "Mess" ? "mess-thali" : "chicken-biryani";

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!live) return;
    const fail = () => { setStatus("Camera unavailable. Take a sample snap or use Gallery."); setLive(false); };
    if (!navigator.mediaDevices?.getUserMedia) return fail();
    let gone = false;
    let stream: MediaStream | undefined;
    setStatus("Starting camera…");
    navigator.mediaDevices.getUserMedia({ video: { facingMode: front ? "user" : "environment" }, audio: false }).then((st) => {
      if (gone) return st.getTracks().forEach((t) => t.stop());
      stream = st;
      if (video.current) video.current.srcObject = st;
      setStatus("");
    }).catch(() => { if (!gone) fail(); });
    return () => { gone = true; stream?.getTracks().forEach((t) => t.stop()); };
  }, [live, front]);

  const pick = async (f: File) => {
    if (!f.type.startsWith("image/")) return toast("Choose an image file");
    const url = URL.createObjectURL(f);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      setPhoto(shrink(img, img.naturalWidth, img.naturalHeight));
      setStatus("Gallery photo selected");
    } catch {
      toast("This image could not be opened");
    } finally {
      URL.revokeObjectURL(url);
    }
  };
  const shoot = () => {
    if (photo) { setPhoto(""); setStatus(""); return; }
    const v = video.current;
    if (live && !v?.videoWidth) return toast("Camera is still starting");
    setPhoto(live && v ? shrink(v, v.videoWidth, v.videoHeight) : sample);
    setStatus(live ? "Photo captured" : "Sample photo captured");
    if (flash) setFlashes((n) => n + 1);
  };
  const post = () => {
    if (!photo || !stars || posting) return;
    const day = today();
    const counts = keep && s.lastSnapDay !== day;
    const bite: Bite = { id: crypto.randomUUID?.() ?? String(Date.now()), author: "Aarav", avatar: 0, photo, meal, stars, caption: caption.trim(), fire: 0, time: "Just now", mine: true };
    setPosting(true);
    timer.current = setTimeout(() => {
      set((p) => {
        const next = {
          ...p, bites: [bite, ...p.bites].slice(0, 16),
          snapStreak: counts ? (p.lastSnapDay === 0 || day - p.lastSnapDay === 1 ? p.snapStreak + 1 : 1) : p.snapStreak,
          lastSnapDay: counts ? day : p.lastSnapDay,
        };
        return counts ? earn(next, "Daily Streak Bonus", 0, 5) : next;
      });
      nav.replace(counts ? "snap/posted-streak" : "snap/posted");
    }, 520);
  };

  return (
    <Screen title="New Snap" width="narrow" footer={
      <div className="shrink-0 border-t border-[#ece5da] bg-cream px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
        <div className="mx-auto md:max-w-[440px]">
          <button className={`${primary} w-full`} disabled={!photo || !stars || posting} aria-busy={posting} onClick={post}>
            {posting ? <><span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" /> Posting snap…</> : <>Post Snap <Icon name="arrow" size={17} /></>}
          </button>
          {(!photo || !stars) && <p className={`${muted} mt-2 text-center`}>Take or choose a photo and rate your meal.</p>}
        </div>
      </div>
    }>
      <div className="space-y-3.5">
        <div className="relative isolate aspect-[1.48] overflow-hidden rounded-[21px] bg-midnight text-white">
          <Photo key={`sample-${sample}`} name={sample} eager className="absolute! inset-0 -z-20 opacity-75" />
          {live && <video ref={video} autoPlay playsInline muted className={`absolute inset-0 -z-10 size-full object-cover ${front ? "-scale-x-100" : ""}`} />}
          {photo && <Photo key={`shot-${photo.slice(-40)}`} name={photo} alt="Your meal" eager className="absolute! inset-0 -z-10" />}
          <div aria-hidden="true" className="pointer-events-none absolute inset-[22%] grid grid-cols-3 grid-rows-3 rounded-md border-2 border-white/80">{Array.from({ length: 9 }, (_, i) => <span key={i} className="border border-white/20" />)}</div>
          <div className="absolute inset-x-2 top-2 flex items-center justify-between">
            <IconButton name="bolt" label="Toggle shutter flash" pressed={flash} onClick={() => setFlash(!flash)} className={flash ? "bg-ember text-midnight" : "bg-midnight text-white"} />
            <Pill>{photo ? "CAPTURED" : live ? (front ? "FRONT CAMERA" : "REAR CAMERA") : "SAMPLE VIEW"}</Pill>
            <IconButton name="flip" label="Flip camera" onClick={() => { setPhoto(""); setFront(!front); setStatus(""); }} className="bg-midnight text-white" />
          </div>
          {flashes > 0 && <div key={flashes} aria-hidden="true" className="pointer-events-none absolute inset-0 animate-shutter bg-white" />}
        </div>
        <div className="flex items-center justify-between gap-1 rounded-[16px] bg-[#1d263b] px-2 py-1.5 text-white">
          <IconButton name="gallery" label="Choose photo from Gallery" onClick={() => file.current?.click()} />
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void pick(f); e.target.value = ""; }} />
          <button aria-label={photo ? "Retake photo" : "Take photo"} onClick={shoot} className="grid size-[49px] place-items-center rounded-full border-2 border-white bg-ember text-midnight"><Icon name={photo ? "flip" : "camera"} size={21} /></button>
          <button className="min-h-11 rounded-xl px-1 text-sm font-semibold" onClick={() => { setPhoto(""); setStatus(""); setLive(!live); }}>{live ? "Use sample" : "Use camera"}</button>
        </div>
        {status && <p role="status" className="text-sm font-medium text-muted">{status}</p>}
        <div className={`${card} space-y-2 p-3`}>
          <h2 className="text-sm font-extrabold">Meal type</h2><Chips label="Meal type" options={["Mess", "Swiggy Order"]} value={meal} onChange={setMeal} />
          <h2 className="pt-1 text-sm font-extrabold">Rate Your Meal</h2><Stars value={stars} onChange={setStars} label="Rate your meal" />
        </div>
        <textarea aria-label="Add a caption (optional)" placeholder="Add a caption... (optional)" maxLength={180} value={caption} onChange={(e) => setCaption(e.target.value)} className={`${card} min-h-16 w-full px-3 py-2.5 text-sm`} />
        <label className={`${card} flex min-h-14 cursor-pointer items-start gap-2.5 p-3 text-sm`}>
          <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[#b74910]" />
          <span><strong className="block">Keep My Streak</strong>This snap will count towards your daily streak.</span>
        </label>
      </div>
    </Screen>
  );
}
