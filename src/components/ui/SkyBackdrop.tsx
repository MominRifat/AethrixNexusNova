import { cn } from "@/lib/utils";

/** Grid cells that light up in turn: [column, row, delay in seconds]. */
const CELLS = [[2, 1, 0], [5, 4, 2.2], [13, 2, 1.1], [16, 5, 3.4], [9, 6, 4.6], [18, 1, 5.5]];

const TONES = { light: "sky-light", deep: "sky-deep", text: "sky-text" };

/** Sky, faint grid and slow drifting haze. The parent needs `relative isolate overflow-hidden`. */
export function SkyBackdrop({ tone = "light" }: { tone?: "light" | "deep" | "text" }) {
  return (
    <div aria-hidden="true" className={cn("absolute inset-0 -z-10 overflow-hidden", TONES[tone])}>
      <div className="sky-haze absolute left-[-10%] top-[8%] h-[46%] w-[62%] animate-drift" />
      <div className="sky-haze absolute right-[-14%] top-[34%] h-[52%] w-[70%] animate-drift [animation-delay:-14s] [animation-direction:alternate-reverse]" />
      <div className="sky-grid absolute inset-0">
        {CELLS.map(([col, row, delay]) => (
          <span
            key={`${col}-${row}`}
            className="absolute h-[72px] w-[72px] animate-cell bg-current opacity-0"
            style={{ left: col * 72, top: row * 72, animationDelay: `${delay}s` }}
          />
        ))}
      </div>
    </div>
  );
}
