import type { CSSProperties } from "react";
import { Check, MousePointer2, UserRound } from "lucide-react";

const Line = ({ className }: { className: string }) => <span className={`block h-2 rounded-full ${className}`} />;
/** When a part arrives, in seconds after the card comes into view. */
const at = (seconds: number) => ({ "--late": `${seconds}s` }) as CSSProperties;

/** Small drawings for the four steps. Each plays once when it is first seen. */
export const STEP_ART = [
  <div key="talk" className="flex w-[78%] flex-col gap-3">
    <div className="in in-pop flex origin-bottom-left items-end gap-2.5" style={at(0.4)}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white"><UserRound size={22} /></span>
      <span className="flex-1 space-y-2 rounded-2xl rounded-bl-sm bg-paper p-3.5 shadow-[0_8px_20px_-10px_rgb(11_29_75/0.35)]"><Line className="w-full bg-[#c9d5f2]" /><Line className="w-2/3 bg-[#c9d5f2]" /></span>
    </div>
    <div className="in in-pop flex origin-bottom-right items-end gap-2.5" style={at(1.1)}>
      <span className="flex-1 space-y-2 rounded-2xl rounded-br-sm bg-brand p-3.5"><Line className="w-full bg-white/70" /><Line className="w-1/2 bg-white/70" /></span>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mint text-ink"><UserRound size={22} /></span>
    </div>
  </div>,
  <div key="design" className="relative h-full w-[108px] translate-y-6">
    <div className="h-full overflow-hidden rounded-t-[20px] border-[4px] border-b-0 border-ink bg-paper p-2">
      <span className="in in-pop block h-14 rounded-lg bg-brand" style={at(0.5)} />
      <span className="mt-2 grid grid-cols-2 gap-1.5">
        <span className="in in-pop h-11 rounded-md bg-[#ffd9c2]" style={at(0.75)} />
        <span className="in in-pop h-11 rounded-md bg-[#c9f7e4]" style={at(0.95)} />
      </span>
      <span className="in in-pop mt-2 block h-5 rounded-md bg-cart" style={at(1.2)} />
    </div>
    <span className="in step-cursor absolute -right-6 bottom-12">
      <MousePointer2 size={34} className="fill-ink text-white" strokeWidth={1.5} />
    </span>
  </div>,
  <div key="build" className="w-[78%] space-y-2.5 rounded-2xl bg-paper p-4 shadow-[0_8px_20px_-10px_rgb(11_29_75/0.35)]">
    {["w-3/4", "w-1/2", "w-2/3"].map((w, i) => (
      <span key={w} className="flex items-center gap-2.5">
        <span className="relative h-6 w-6 shrink-0 rounded-full border-2 border-[#c9d5f2]">
          {i < 2 && (
            <span className="in in-pop absolute -inset-0.5 grid place-items-center rounded-full bg-ok text-white" style={at(0.6 + i * 0.5)}><Check size={14} strokeWidth={3} /></span>
          )}
        </span>
        <Line className={`${w} bg-[#c9d5f2]`} />
      </span>
    ))}
    <span className="block h-2.5 overflow-hidden rounded-full bg-brand-soft"><span className="in step-bar block h-full w-2/3 origin-left rounded-full bg-brand" /></span>
  </div>,
  <div key="launch" className="text-center">
    <span className="in step-switch mx-auto flex h-14 w-[104px] justify-end rounded-full bg-ok p-1.5"><span className="in step-knob h-11 w-11 rounded-full bg-paper shadow-md" /></span>
    <span className="in in-pop mt-3 block text-lg font-semibold text-ink" style={at(1.3)}>Live</span>
  </div>,
];
