"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { LogoMark } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";
import { ThreeErrorBoundary } from "./ThreeErrorBoundary";

const NovaScene = dynamic(() => import("./NovaScene"), { ssr: false });

let supports3D: boolean | null = null;

function canRender3D(): boolean {
  if (supports3D === null) {
    try {
      supports3D = Boolean(document.createElement("canvas").getContext("webgl2"));
    } catch {
      supports3D = false;
    }
  }
  return supports3D && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribe(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function StillMark({ inverted }: { inverted: boolean }) {
  return (
    <div className="grid h-full place-items-center">
      <LogoMark inverted={inverted} className="h-3/5" />
    </div>
  );
}

/** Loads the 3D scene when it is near the screen and pauses it when it leaves. */
export function NovaStage({ active, className }: { active?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasBeenNear, setHasBeenNear] = useState(false);
  const is3D = useSyncExternalStore<boolean | null>(subscribe, canRender3D, () => null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasBeenNear(true);
      },
      { rootMargin: "150px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={cn("relative", className)}>
      {is3D === false && <StillMark inverted={active !== undefined} />}
      {is3D && hasBeenNear && (
        <ThreeErrorBoundary fallback={<StillMark inverted={active !== undefined} />}>
          <div className="absolute inset-0 animate-rise">
            <NovaScene isInView={isInView} active={active} />
          </div>
        </ThreeErrorBoundary>
      )}
    </div>
  );
}
