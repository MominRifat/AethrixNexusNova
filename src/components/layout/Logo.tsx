import { useId } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Two linked frames. They draw themselves in on load, and part and re-link on hover.
 * Keep public/logo-mark.svg in sync; the 3D version is src/components/three/NovaMark.tsx.
 */
export function LogoMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  const id = useId();
  const frame = { width: 32, height: 32, rx: 11, pathLength: 1 };
  return (
    <svg viewBox="2 2 60 60" className={cn("logo-mark", className)} aria-hidden="true" fill="none" strokeWidth="8">
      {/* Each mask cuts a small gap where the other frame passes on top. */}
      <mask id={`${id}a`} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <path fill="#fff" d="M0 0h64v64H0z" />
        <path fill="#000" d="M17.5 33h13v14h-13z" />
      </mask>
      <mask id={`${id}b`} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <path fill="#fff" d="M0 0h64v64H0z" />
        <path fill="#000" d="M33.5 17h13v14h-13z" />
      </mask>
      <g mask={`url(#${id}a)`}>
        <rect x="8" y="8" {...frame} className="logo-frame-a" stroke={inverted ? "#ffffff" : "#1f45ff"} />
      </g>
      <g mask={`url(#${id}b)`}>
        <rect x="24" y="24" {...frame} className="logo-frame-b" stroke={inverted ? "#9fdcff" : "#35b4ff"} />
      </g>
    </svg>
  );
}

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Aethrix Nexus Nova, home"
      className={cn("logo inline-flex shrink-0 items-center gap-2 whitespace-nowrap", inverted && "text-white", className)}
    >
      <LogoMark inverted={inverted} className="h-[30px] w-[30px] shrink-0 xl:h-9 xl:w-9" />
      <span className="text-[15px] font-bold tracking-[-0.03em] xl:text-lg">
        Aethrix <span className={inverted ? "text-[#9fdcff]" : "text-brand"}>Nexus Nova</span>
      </span>
    </Link>
  );
}
