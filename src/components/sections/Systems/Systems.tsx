"use client";

import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { SYSTEMS } from "@/lib/systems";
import { cn } from "@/lib/utils";
import { SystemScreen } from "./SystemScreen";

export function Systems() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = useRef<HTMLDivElement>(null);
  const system = SYSTEMS[index];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + SYSTEMS.length) % SYSTEMS.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!screen.current || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    screen.current.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`;
  };

  return (
    <section id="systems" className="section-y bg-mist">
      <div className="site-container">
        <div className="reveal grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.5fr_1fr]">
          <h2 className="section-title">Management systems for the way you work.</h2>
          <p className="max-w-md text-[1.1rem] text-ink-2">
            Pick your business to see what a system could look like. We shape the real one around your own process.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
          <div
            role="tablist"
            aria-label="Type of business"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 content-start gap-2 lg:grid-cols-1"
          >
            {SYSTEMS.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`system-tab-${s.id}`}
                aria-selected={i === index}
                aria-controls="system-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
                className={cn(
                  "min-h-12 rounded-2xl px-4 py-3 text-left font-bold leading-tight transition-colors lg:px-5 lg:py-4 lg:text-lg",
                  i === index ? "bg-brand text-white" : "bg-paper hover:bg-brand-soft lg:bg-transparent"
                )}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div
            id="system-panel"
            role="tabpanel"
            aria-labelledby={`system-tab-${system.id}`}
            onPointerMove={tilt}
            onPointerLeave={() => screen.current && (screen.current.style.transform = "")}
            className="min-w-0 [perspective:1400px]"
          >
            <div ref={screen} className="transition-transform duration-300 ease-out will-change-transform">
              <SystemScreen key={system.id} system={system} />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-md text-[1.1rem] font-semibold">{system.summary}</p>
              <ButtonLink href="/contact">Ask for a system like this</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
