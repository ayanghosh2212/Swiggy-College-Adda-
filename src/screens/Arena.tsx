import { Icon } from "../components/Icon";
import { Photo } from "../components/Photo";
import { Screen } from "../components/Screen";
import { Stats } from "../components/Stats";
import { card, eyebrow, Heading, title } from "../components/ui";
import { GAMES } from "../data/campus";
import { useAdda } from "../state/store";

export default function Arena() {
  const { nav } = useAdda();
  return (
    <Screen title="Swiggy College Adda" brand="adda" tabs width="wide">
      <div className="space-y-3.5 lg:space-y-6">
        <div className="items-center justify-between gap-6 space-y-3.5 lg:flex lg:space-y-0">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className={`${eyebrow} flex items-center gap-1 text-rust`}><Icon name="pin" size={15} /> HOSTEL J, NIT JAMSHEDPUR</p>
              <h2 className="type-hero mt-1 lg:text-[36px]">Hey, Aarav! <span className="inline-block align-middle text-ember"><Icon name="spark" size={22} /></span></h2>
              <p className="mt-0.5 text-sm text-[#5f5a53]">Your Hostel. Your Food. Your Adda.</p>
            </div>
            <span className="rounded-full border border-[#ecd9c3] bg-[#fff1df] p-2.5 text-rust lg:hidden"><Icon name="utensils" size={22} /></span>
          </div>
          <div className="lg:w-[460px]"><Stats dark /></div>
        </div>

        <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-5">
          <button onClick={() => nav.go("recap")} className="zoom-photo relative isolate block min-h-[171px] w-full overflow-hidden rounded-[21px] bg-[#ed5829] p-3.5 text-left text-[#24120a] lg:min-h-[270px] lg:p-6">
            <Photo name="students" alt="Students laughing together over their laptops" eager position="78% 30%" className="absolute! inset-y-0 right-0 -z-20 w-[66%]" />
            <span className="absolute inset-0 -z-10 bg-linear-to-r from-[#ff8b57] from-36% via-[#fd7544cc] via-52% to-[#ed582926]" />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#281b28] px-2.5 py-1 text-[12px] font-semibold tracking-wide text-white"><span className="size-1.5 rounded-full bg-[#ffad50]" /> LIVE NOW</span>
            <span className="type-hero mt-1.5 block max-w-[175px] lg:mt-4 lg:max-w-none lg:text-[42px]">Eat or<br />Escape<span className="text-white">.</span></span>
            <span className="mt-1.5 block max-w-[155px] text-sm leading-snug lg:max-w-[200px]">Vote, plan & pool with your hostel!</span>
            <span className="mt-1.5 flex items-center gap-1 text-sm font-semibold">Weekly recap <Icon name="arrow" size={15} /></span>
          </button>

          <button onClick={() => nav.go("adda")} className="zoom-photo relative isolate order-last block min-h-[119px] w-full overflow-hidden rounded-[20px] bg-midnight p-3 text-left text-white lg:order-none lg:p-6">
            <Photo name="gate-night" alt="NIT Jamshedpur main gate at night" position="50% 35%" className="absolute! inset-y-0 right-0 -z-20 w-[62%]" />
            <span className="absolute inset-0 -z-10 bg-linear-to-r from-[#101522] from-38% via-[#101522b8] via-60% to-[#10152214]" />
            <span className={`${eyebrow} flex items-center gap-1.5 text-[#ffd183]`}><Icon name="moon" size={14} /> MIDNIGHT DROP <span className="font-semibold">· 11:30 PM</span></span>
            <span className="mt-1 block text-[23px] leading-none font-extrabold tracking-tight lg:mt-3 lg:text-[36px]">Adda Call</span>
            <span className="mt-1 block max-w-58 text-sm font-semibold lg:mt-2">Aaj bahar ka khana kaun khayega?</span>
            <span className="mt-1.5 flex items-center gap-1 text-sm font-extrabold text-[#ffbd7e]">Explore pools <Icon name="arrow" size={15} /></span>
          </button>

          <section className="lg:col-span-2">
            <Heading title="Campus Mini-Games" action="View all" onClick={() => nav.go("games")} />
            <div className="grid grid-cols-4 gap-2 lg:gap-5">
              {GAMES.map((g, i) => (
                <button key={g.name} onClick={() => nav.go(`game/${i}`)} className={`${card} flex min-h-[81px] flex-col items-center justify-center gap-1 px-0.5 text-center text-sm leading-none font-extrabold lg:min-h-[110px] lg:gap-2`}>
                  <span className={`grid size-8 place-items-center rounded-[10px] lg:size-11 ${g.bg}`}><Icon name={g.icon} size={19} /></span>{g.name}
                </button>
              ))}
            </div>
          </section>

          <button onClick={() => nav.go("snap")} className="flex min-h-[94px] w-full items-center gap-3 rounded-[20px] border border-[#f7d4b5] bg-[#ffead7] p-3 text-left lg:p-5">
            <span className="grid size-12 shrink-0 rotate-[-8deg] place-items-center rounded-[14px] bg-[#bd460d] text-white"><Icon name="camera" size={24} /></span>
            <span className="min-w-0 flex-1">
              <span className={`${eyebrow} block text-rust`}>CAMPUS PHOTO CLUB</span>
              <span className={`${title} block`}>Snap Bite</span>
              <span className="block text-sm text-[#573d30]">Eat. Snap. Streak. Repeat.</span>
            </span>
            <Icon name="arrow" size={19} />
          </button>

          <button onClick={() => nav.reset("rasoi")} className={`${card} order-last flex w-full items-center justify-between gap-3 p-3.5 text-left lg:order-none`}>
            <span>
              <span className={title}>Maa Ki Rasoi</span>
              <span className="block text-sm">Ghar jaisa khana, hostel-friendly prices!</span>
              <span className="mt-1 block text-sm font-extrabold text-rust">Meals from ₹79 →</span>
            </span>
            <Photo name="thali" alt="Homestyle thali" className="size-[83px] shrink-0 rounded-xl" />
          </button>
        </div>
      </div>
    </Screen>
  );
}
