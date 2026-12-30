import { ArrowLeft, Check, MousePointer2, Shirt } from "lucide-react";
import { cn } from "@/lib/utils";
import { BannerActions, BannerTitle, PhoneFrame, WindowBar, bannerBox, type BannerProps } from "./BannerParts";

const SIZES = ["S", "M", "L", "XL"];

/** The old price, then the new one once it is saved. */
function Changing({ from, to, late }: { from: string; to: string; late: string }) {
  return (
    <span className="grid">
      <span className={cn("app-old loop [grid-area:1/1]", late)}>{from}</span>
      <span className={cn("app-new loop [grid-area:1/1]", late)}>{to}</span>
    </span>
  );
}

function Picture({ className, late = "[--late:7.9s]" }: { className?: string; late?: string }) {
  return (
    <div className={cn("relative grid place-items-center overflow-hidden rounded-lg bg-[linear-gradient(160deg,#eef1f8,#d5ddef)] text-[#1f3f8f]", className)}>
      <Shirt strokeWidth={1} className="h-3/5 w-3/5 fill-[#2c57bd]/25" />
      <span className={cn("app-new loop absolute inset-0 grid place-items-center bg-[linear-gradient(160deg,#eaf6ef,#cfe8da)] text-[#0b6b50]", late)}>
        <Shirt strokeWidth={1} className="h-3/5 w-3/5 fill-[#0b6b50]/25" />
      </span>
    </div>
  );
}

function Details({ isPhone = false }: { isPhone?: boolean }) {
  return (
    <div>
      <p className={cn("font-semibold leading-tight", isPhone ? "text-base" : "text-[26px]")}>Cotton panjabi</p>
      <p className={cn("mt-2 font-bold", isPhone ? "text-lg" : "text-2xl")}><Changing from="৳1,450" to="৳1,250" late="[--late:4.6s]" /></p>
      <div className="mt-3 flex gap-2">
        {SIZES.map((s) => (
          <span key={s} className={cn("grid place-items-center rounded-lg border text-sm", isPhone ? "h-8 w-9" : "h-10 w-11", s === "M" ? "border-2 border-ink font-semibold" : "border-line")}>{s}</span>
        ))}
      </div>
      {!isPhone && <p className="mt-4 rounded-[10px] bg-[#15171c] py-3 text-center text-[15px] font-semibold text-white">Add to cart</p>}
    </div>
  );
}

/** One edit in the admin panel, shown on the website and in the app. The product is an example. */
export function AppBanner({ banner, product }: BannerProps) {
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "flex h-[600px] flex-col bg-[#f6d4c9] text-ink lg:h-[585px]")}>
      <div className="flex flex-wrap items-center justify-between gap-5 px-5 py-7 lg:h-[120px] lg:px-[46px] lg:py-0">
        <BannerTitle banner={banner} />
        <BannerActions banner={banner} product={product} />
      </div>
      <div aria-hidden="true" className="relative min-h-0 flex-1">
        <div className="in in-rise absolute inset-y-0 left-[46px] [--from:60%] [--late:100ms] hidden w-[735px] overflow-hidden rounded-t-xl bg-white lg:block">
          <WindowBar />
          <p className="px-7 pt-4 text-xl font-semibold">Your store</p>
          <div className="grid grid-cols-[258px_222px] gap-9 px-7 pt-4">
            <Picture className="h-[325px]" />
            <Details />
          </div>
        </div>
        <div className="in in-rise absolute left-5 top-0 z-10 [--from:60%] [--late:420ms] w-[230px] rounded-2xl bg-white p-5 text-[15px] shadow-[0_30px_60px_-20px_rgb(90_40_20/0.5)] lg:left-[615px] lg:top-[66px] lg:w-[316px] lg:p-6">
          <p className="flex justify-between text-xl font-semibold">Edit product <span className="text-base font-normal text-ink-3">Admin</span></p>
          <div className="mt-4 grid grid-cols-[1fr_120px] items-center gap-y-4 max-lg:grid-cols-[1fr_90px]">
            <span>Picture</span><Picture className="h-[110px]" late="[--late:6s]" />
            <span>Price</span><span className="rounded-lg border border-[#8d99b5] px-3 py-2"><Changing from="1,450" to="1,250" late="[--late:2.8s]" /></span>
            <span>Show on site</span><span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white"><Check size={18} /></span>
          </div>
          <p className="app-save loop mt-5 rounded-[10px] bg-brand py-3 text-center font-semibold text-white">Save</p>
          <MousePointer2 size={28} className="app-hand loop absolute bottom-3 right-20 fill-ink text-white" />
        </div>
        <PhoneFrame className="in in-rise absolute [--from:60%] [--late:220ms] right-4 top-0 h-[560px] w-[170px] sm:w-[258px] lg:right-[62px]">
          <p className="flex items-center gap-2 px-4 pb-3 pt-9 text-sm font-semibold"><ArrowLeft size={16} /> Product details</p>
          <Picture className="mx-3 h-[180px] lg:h-[260px]" />
          <div className="p-4"><Details isPhone /></div>
        </PhoneFrame>
      </div>
    </section>
  );
}
