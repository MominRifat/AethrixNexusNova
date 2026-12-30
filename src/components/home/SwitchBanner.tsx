"use client";

import { useState } from "react";
import { MiniScreen, PhoneScreen } from "@/components/store/MiniScreen";
import { cn } from "@/lib/utils";
import { BannerActions, PhoneFrame, bannerBox, type BannerProps } from "./BannerParts";

const VIEWS = [
  { label: "Shop counter", preview: "system:pos" },
  { label: "Restaurant", preview: "system:restaurant" },
];

/** Yellow banner where the visitor switches between two screens. */
export function SwitchBanner({ banner, product }: BannerProps) {
  const [index, setIndex] = useState(0);
  const { preview } = VIEWS[index];
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "h-[540px] bg-[#ffc90f] text-ink lg:h-[589px]")}>
      <div className="relative z-10 px-5 pt-7 lg:flex lg:h-full lg:w-[380px] lg:flex-col lg:justify-center lg:pl-[57px] lg:pr-0 lg:pt-0">
        <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.03em] lg:text-[42px]">{banner.title}</h2>
        <p className="mt-2">{banner.summary}</p>
        <div role="group" aria-label="Choose a screen" className="mt-4 inline-flex self-start rounded-xl bg-[#e3b000] p-1">
          {VIEWS.map((v, i) => (
            <button key={v.label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={cn("min-h-11 rounded-[9px] px-4 text-[15px] font-semibold transition-colors", i === index && "bg-white")}>
              {v.label}
            </button>
          ))}
        </div>
        <BannerActions banner={banner} product={product} className="mt-4" />
      </div>
      <div key={preview} aria-hidden="true" className="absolute inset-0">
        <MiniScreen preview={preview} className="in in-up absolute bottom-8 left-5 aspect-[16/10.4] w-[78%] rounded-xl shadow-[0_30px_60px_-24px_rgb(70_50_0/0.6)] lg:bottom-auto lg:left-[34.4%] lg:top-[70px] lg:w-[610px]" />
        <PhoneFrame className="in in-up absolute [--late:140ms] bottom-5 right-4 aspect-[1/2.05] w-[32%] lg:bottom-auto lg:right-[3.6%] lg:top-[42px] lg:w-[182px]">
          <PhoneScreen preview={preview} />
        </PhoneFrame>
      </div>
    </section>
  );
}
