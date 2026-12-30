import Image from "next/image";
import { Shirt } from "lucide-react";
import { MiniScreen, PhoneScreen } from "@/components/store/MiniScreen";
import { cn } from "@/lib/utils";
import { BannerActions, PhoneFrame, bannerBox, type BannerProps } from "./BannerParts";

/** Dark on the left with a photo, bright green on the right with a phone. */
export function SplitBanner({ banner, product }: BannerProps) {
  const preview = product && !product.preview.startsWith("icon") ? product.preview : "store:fashion";
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "on-ink h-[540px] bg-[#111214] text-white lg:h-[602px]")}>
      <div aria-hidden="true" className="in in-push absolute inset-y-0 right-0 w-[25%] bg-[#d2f01e] [--late:120ms]" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[47%] overflow-hidden max-lg:hidden">
        {banner.image ? (
          <Image src={banner.image} alt="" fill sizes="600px" className="in in-near object-cover" />
        ) : (
          <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_45%_45%,#4a4d57,#111214_68%)]">
            <Shirt strokeWidth={0.7} className="in in-near h-[400px] w-[400px] fill-[#d2f01e]/10 text-[#d2f01e]" />
          </div>
        )}
      </div>
      <div className="relative z-10 px-5 pt-7 lg:ml-[47%] lg:w-[340px] lg:px-0 lg:pt-[34px]">
        <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.03em] text-white lg:text-[44px]">{banner.title}</h2>
        <p className="mt-2 max-w-[60%] lg:max-w-none">{banner.summary}</p>
        <BannerActions banner={banner} product={product} isDark className="mt-3" />
      </div>
      <div aria-hidden="true">
        <MiniScreen preview={preview} className="in in-up absolute [--d:900ms] [--from:34%] [--late:520ms] bottom-10 left-5 aspect-[16/10] w-[74%] rounded-xl shadow-2xl lg:bottom-[48px] lg:left-[46.5%] lg:w-[405px]" />
        <PhoneFrame className="in in-drop absolute [--late:780ms] bottom-6 right-4 aspect-[1/2.05] w-[34%] max-w-[205px] lg:bottom-auto lg:right-[4.4%] lg:top-[57px] lg:w-[205px]">
          <PhoneScreen preview={preview} />
        </PhoneFrame>
      </div>
    </section>
  );
}
