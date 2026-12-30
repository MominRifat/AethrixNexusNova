"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { NovaStage } from "@/components/three/NovaStage";
import { ButtonLink } from "@/components/ui/Button";
import { SkyBackdrop } from "@/components/ui/SkyBackdrop";
import { taka, type Slide } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { Laptop, Phone, Tablet } from "./Devices";
import { MiniScreen } from "./MiniScreen";

const THEMES: Record<string, { panel: string; isLight: boolean; glow?: string }> = {
  navy: { panel: "bg-[#071234] text-white", isLight: false, glow: "bg-[radial-gradient(48%_41%_at_50%_64%,rgb(120_164_250/0.5),rgb(58_104_214/0.22)_55%,transparent)]" },
  blue: { panel: "bg-[radial-gradient(circle_at_50%_30%,#2f6bea,#1745ab_70%)] text-white", isLight: false },
  wine: { panel: "bg-[#3d0d1c] text-white", isLight: false, glow: "bg-[radial-gradient(48%_41%_at_50%_64%,rgb(255_150_160/0.4),rgb(190_40_70/0.25)_55%,transparent)]" },
  green: { panel: "bg-[radial-gradient(circle_at_50%_60%,#12806f,#063b3a_75%)] text-white", isLight: false },
  sky: { panel: "bg-[#c9dcff]", isLight: true },
  clouds: { panel: "isolate", isLight: true },
};

const LINEUPS: Record<string, { left: string[]; right: string[]; phone: string; tablet: string; laptop?: string }> = {
  systems: {
    left: ["system:clinic", "store:fashion", "system:pos", "system:hr"],
    right: ["system:restaurant", "store:gadget", "system:property", "store:grocery"],
    phone: "system:clinic",
    tablet: "system:restaurant",
  },
  restaurant: {
    left: ["system:restaurant", "store:grocery", "system:pos", "system:hr"],
    right: ["store:grocery", "system:restaurant", "store:gadget", "system:pos"],
    phone: "system:restaurant",
    tablet: "system:pos",
    laptop: "system:restaurant",
  },
  store: {
    left: ["shop:fashion", "store:grocery", "shop:gadget", "store:company"],
    right: ["shop:gadget", "store:company", "shop:fashion", "store:grocery"],
    phone: "shop:perfume",
    tablet: "shop:fashion",
    laptop: "shop:gadget",
  },
};

/** Beside a real project only plain drawings move, so no example shop looks like a client's. */
const PLAIN_SIDES = { left: ["store:grocery", "store:fashion", "store:gadget", "store:company"], right: ["store:gadget", "store:company", "store:grocery", "store:fashion"] };

function SideScreens({ previews, side }: { previews: string[]; side: "left" | "right" }) {
  return (
    <div aria-hidden="true" className={cn("hero-side in in-side", side === "left" ? "hero-side-left" : "hero-side-right")}>
      <div className="hero-reel">
        {[...previews, ...previews].map((p, i) => (
          <div key={i} className="hero-tile"><MiniScreen preview={p} className="h-full w-[300px] md:w-full" /></div>
        ))}
      </div>
    </div>
  );
}

function DeviceArt({ name, image, address }: { name: string; image?: string; address?: string }) {
  const lineup = LINEUPS[name] ?? LINEUPS.systems;
  return (
    <div className="absolute inset-0 [container-type:size]">
      <Laptop preview={image ? undefined : lineup.laptop ?? "system:school"} image={image} address={address} className="hero-laptop" />
      <Phone preview={lineup.phone} image={image} address={address} className="hero-phone in in-turn" />
      <Tablet preview={lineup.tablet} image={image} address={address} className="hero-tablet in in-turn" />
    </div>
  );
}

function SlideArt({ slide }: { slide: Slide }) {
  if (slide.image) return <DeviceArt name="store" image={slide.image} address={slide.title} />;
  if (slide.art in LINEUPS) return <DeviceArt name={slide.art} />;
  return <NovaStage active={slide.art === "all" ? undefined : Number(slide.art)} className="absolute inset-0" />;
}

const SLIDE_MS = 7000;

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHeld, setIsHeld] = useState(false);

  const go = useCallback((to: number) => setIndex((to + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (slides.length < 2 || !isPlaying || isHeld || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(index + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [go, index, isHeld, isPlaying, slides.length]);

  const slide = slides[index];
  const theme = THEMES[slide.theme] ?? THEMES.navy;
  const control = "grid h-11 w-11 place-items-center rounded-full text-brand transition-colors hover:bg-brand-soft";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={() => setIsHeld(false)}
      className="px-3 pt-3 lg:px-4 lg:pt-2"
    >
      <div
        key={index}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${slides.length}`}
        className={cn("relative hero-slide flex animate-fade flex-col overflow-hidden rounded-3xl", theme.panel, !theme.isLight && "on-ink")}
      >
        {theme.glow && <div aria-hidden="true" className={cn("in in-glow absolute inset-0", theme.glow)} />}
        {slide.theme === "clouds" && <SkyBackdrop />}
        <div className="relative z-10 hero-words mx-auto w-full max-w-[720px] px-4 text-center md:px-6">
          <h2 className="text-[26px] font-medium leading-[1.08] tracking-[-0.028em] md:text-[calc(1.88vw+18.8px)]">{slide.title}</h2>
          <p className={cn("mx-auto mt-[0.55em] max-w-[36ch] text-balance text-[15px] leading-[1.42] md:text-[calc(0.3vw+12.7px)]", theme.isLight && "text-ink")}>{slide.summary}</p>
          <div className="mt-2 flex flex-col items-center justify-center gap-x-4 gap-y-2 md:mt-3 md:flex-row">
            {slide.price !== null && (
              <p className="whitespace-nowrap text-[22px] font-bold leading-[22px]">
                <span className="text-[15px] font-medium">From </span>
                {taka(slide.price)}
              </p>
            )}
            <ButtonLink href={slide.link} variant={theme.isLight ? "brand" : "white"}>
              {slide.button} <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
        {slide.art in LINEUPS && (
          <>
            <SideScreens previews={(slide.image ? PLAIN_SIDES : LINEUPS[slide.art]).left} side="left" />
            <SideScreens previews={(slide.image ? PLAIN_SIDES : LINEUPS[slide.art]).right} side="right" />
          </>
        )}
        <div className="relative flex-1"><SlideArt slide={slide} /></div>
      </div>

      <div className={cn("mt-1.5 flex items-center justify-between gap-x-4 lg:mt-2 lg:justify-center", slides.length < 2 && "hidden")}>
        <div className="rail min-w-0 auto-cols-max gap-x-[26px] px-1 lg:px-2.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-current={i === index}
              onClick={() => go(i)}
              className={cn("relative h-11 text-[15px] font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-[3px] after:h-[3px] after:rounded-full after:bg-line", i === index ? "text-ink" : "text-ink-3 hover:text-ink")}
            >
              {s.tab}
              {i === index && (
                <span
                  key={`${index}-${isPlaying && !isHeld}`}
                  className={cn("absolute inset-x-0 bottom-[3px] z-[1] h-[3px] origin-left rounded-full bg-brand", isPlaying && !isHeld && "animate-progress")}
                />
              )}
            </button>
          ))}
        </div>
        <div className="flex shrink-0">
          <button type="button" className={control} onClick={() => setIsPlaying((p) => !p)} aria-label={isPlaying ? "Pause slides" : "Play slides"}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button type="button" className={cn(control, "max-lg:hidden")} onClick={() => go(index - 1)} aria-label="Previous slide">
            <ChevronLeft size={20} />
          </button>
          <button type="button" className={cn(control, "max-lg:hidden")} onClick={() => go(index + 1)} aria-label="Next slide">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
