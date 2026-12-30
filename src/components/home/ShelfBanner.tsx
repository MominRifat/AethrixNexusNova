import { BookOpen, GraduationCap } from "lucide-react";
import { MiniScreen, PhoneScreen } from "@/components/store/MiniScreen";
import { cn } from "@/lib/utils";
import { BannerActions, PhoneFrame, bannerBox, type BannerProps } from "./BannerParts";

/** Things standing on a shelf, with the words on the front of it. */
export function ShelfBanner({ banner, product }: BannerProps) {
  const preview = product && !product.preview.startsWith("icon") ? product.preview : "system:school";
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "on-ink flex h-[600px] flex-col bg-[#4d1428] text-white lg:h-[538px]")}>
      <div aria-hidden="true" className="relative min-h-0 flex-1 bg-[linear-gradient(120deg,#fbf3ea,#ecdccf)]">
        <div className="absolute inset-x-0 bottom-0 h-[45px] bg-[linear-gradient(#7c2b46,#6a2039)]" />
        <span className="in in-put absolute bottom-[18px] left-[4%] grid h-[150px] w-[130px] place-items-center rounded-2xl bg-[linear-gradient(150deg,#ffe3a6,#e9ad3f)] text-[#6b3f00] shadow-xl max-lg:hidden">
          <BookOpen size={76} strokeWidth={1.3} className="shelf-step loop" />
        </span>
        <span className="in in-put absolute bottom-[18px] left-[15.5%] [--late:170ms] grid h-[190px] w-[130px] place-items-center rounded-2xl bg-[linear-gradient(150deg,#46485a,#17181f)] text-white shadow-xl max-lg:hidden">
          <GraduationCap size={80} strokeWidth={1.2} className="shelf-step loop [--late:10.2s]" />
        </span>
        <MiniScreen preview={preview} className="in in-put absolute left-5 top-8 [--late:340ms] aspect-[16/11] w-[66%] rounded-lg shadow-2xl lg:left-[28%] lg:top-[41px] lg:w-[375px]" />
        <MiniScreen preview={preview} className="in in-put absolute bottom-[18px] left-[49.5%] [--late:510ms] hidden h-[300px] w-[431px] rounded-[22px] border-[9px] border-[#10131c] shadow-2xl lg:block" />
        <PhoneFrame className="in in-put absolute [--late:680ms] bottom-[14px] right-5 aspect-[1/2.05] w-[38%] max-w-[150px] lg:right-[5%] lg:w-[150px]">
          <PhoneScreen preview={preview} />
        </PhoneFrame>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-6 lg:h-[132px] lg:px-[57px] lg:py-0">
        <div>
          <h2 className="text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-white lg:text-[44px]">{banner.title}</h2>
          <p className="mt-1.5">{banner.summary}</p>
        </div>
        <BannerActions banner={banner} product={product} isDark />
      </div>
    </section>
  );
}
