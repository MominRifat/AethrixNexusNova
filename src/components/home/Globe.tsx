"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { CityTimes } from "./globe/CityTimes";
import { useGlobe } from "./globe/useGlobe";

const control = "grid h-11 w-11 place-items-center rounded-full text-brand-deep hover:bg-line";

/** A globe that goes from city to city and can be turned by hand. */
export function Globe() {
  const { stage, canvas, mark, card, city, isPlaying, toggle, step } = useGlobe();

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <section aria-label="Where we work" className="site-container relative">
      <h2 className="section-title text-center">Based in Dhaka, working online anywhere</h2>
      <div
        ref={stage}
        role="group"
        tabIndex={0}
        aria-label="Globe with the time in other cities. The arrow keys go from city to city."
        onKeyDown={onKeyDown}
        className="relative -mx-5 mt-4 h-[515px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:mx-0 sm:h-[460px] sm:rounded-3xl lg:h-[560px]"
      >
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full sm:[mask-image:linear-gradient(#000_76%,transparent)]" />
        <span ref={mark} aria-hidden="true" className="globe-mark pointer-events-none absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-[#ef7d2d] bg-white transition-opacity lg:h-[50px] lg:w-[50px]">
          <LogoMark className="h-6 w-6 lg:h-7 lg:w-7" />
        </span>
        <div ref={card} className="pointer-events-none absolute left-0 top-0 w-[270px] rounded-[18px] border border-line bg-paper px-[18px] py-4 opacity-0 shadow-[0_24px_50px_-20px_rgb(11_29_75/0.35)] transition-[opacity,scale] duration-300">
          <CityTimes city={city} />
        </div>
      </div>
      <div className="mx-auto mt-1 flex w-fit sm:mt-4 rounded-full bg-brand-soft p-1 lg:absolute lg:right-[clamp(20px,5.62vw,80px)] lg:top-16 lg:mt-0">
        <button type="button" onClick={() => step(-1)} aria-label="Previous city" className={control}>
          <ArrowLeft size={18} />
        </button>
        <button type="button" onClick={toggle} aria-label={isPlaying ? "Pause the globe" : "Play the globe"} className={`${control} motion-reduce:hidden`}>
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next city" className={control}>
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
