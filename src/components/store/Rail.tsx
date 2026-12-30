"use client";

import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { riseOnView } from "@/lib/rise";
import { cn } from "@/lib/utils";

const arrow =
  "grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-brand transition-colors hover:border-brand disabled:text-ink-3 disabled:opacity-50 max-sm:hidden";
const STEP_MS = 5000;

interface RailProps {
  label: string;
  /** The heading row. The arrows are added at its end. */
  head: (arrows: React.ReactNode) => React.ReactNode;
  className?: string;
  /** Moves on by itself, with a pause button. */
  isMoving?: boolean;
  children: React.ReactNode;
}

/** A row that scrolls sideways, with arrows above and dots below. */
export function Rail({ label, head, className, isMoving = false, children }: RailProps) {
  const rail = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ at: 0, stops: 1 });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHeld, setIsHeld] = useState(false);
  const count = Children.count(children);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      const [first, second] = Array.from(el.children) as HTMLElement[];
      const step = first && second ? second.offsetLeft - first.offsetLeft : el.clientWidth;
      const room = el.scrollWidth - el.clientWidth;
      const stops = room < 8 ? 1 : Math.round(room / step) + 1;
      setView({ at: Math.min(stops - 1, Math.round(el.scrollLeft / step)), stops });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [count]);

  useEffect(() => (rail.current ? riseOnView(rail.current, { together: true }) : undefined), []);

  const go = (to: number) => {
    const el = rail.current;
    if (el) el.scrollTo({ left: (to / Math.max(1, view.stops - 1)) * (el.scrollWidth - el.clientWidth), behavior: "smooth" });
  };

  const isRunning = isMoving && isPlaying && !isHeld && view.stops > 1;
  useEffect(() => {
    if (!isRunning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      const el = rail.current;
      if (el) el.scrollTo({ left: view.at + 1 >= view.stops ? 0 : ((view.at + 1) / (view.stops - 1)) * (el.scrollWidth - el.clientWidth), behavior: "smooth" });
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [isRunning, view]);

  const arrows = view.stops > 1 && (
    <>
      <button type="button" className={arrow} aria-label={`Previous: ${label}`} disabled={view.at === 0} onClick={() => go(view.at - 1)}>
        <ChevronLeft size={20} />
      </button>
      <button type="button" className={arrow} aria-label={`Next: ${label}`} disabled={view.at >= view.stops - 1} onClick={() => go(view.at + 1)}>
        <ChevronRight size={20} />
      </button>
    </>
  );

  return (
    <div onPointerEnter={() => setIsHeld(true)} onPointerLeave={() => setIsHeld(false)} onFocus={() => setIsHeld(true)} onBlur={() => setIsHeld(false)}>
      {head(arrows)}
      <ul ref={rail} tabIndex={0} aria-label={`${label}, scrolls sideways`} className={cn("rail relative -mx-5 -mb-[60px] -mt-5 scroll-px-5 gap-4 px-5 pb-[60px] pt-5 sm:gap-6", className)}>
        {children}
      </ul>
      {view.stops > 1 && (
        <div className="relative mt-4 flex h-8 w-fit items-center gap-1">
          {Array.from({ length: view.stops }, (_, i) => (
            <button key={i} type="button" aria-label={`Go to ${i + 1} of ${view.stops}`} aria-current={i === view.at} onClick={() => go(i)} className="grid h-6 min-w-5 place-items-center">
              <span className={cn("block h-2 rounded-full transition-all duration-300", i === view.at ? "w-[18px] bg-brand" : "w-2 bg-[#c5cede]")} />
            </button>
          ))}
          {isMoving && (
            <button type="button" onClick={() => setIsPlaying((p) => !p)} aria-label={isPlaying ? `Pause: ${label}` : `Play: ${label}`} className="ml-2 grid h-8 w-8 place-items-center rounded-lg border border-line text-brand hover:border-brand motion-reduce:hidden">
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
