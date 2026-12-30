import { MiniScreen } from "@/components/store/MiniScreen";
import { cn } from "@/lib/utils";
import { BannerActions, BannerTitle, bannerBox, type BannerProps } from "./BannerParts";

const COLUMNS = [
  [["system:clinic", "Clinic"], ["store:grocery", "Grocery"], ["system:hr", "HR and payroll"], ["store:company", "Company site"]],
  [["store:fashion", "Fashion"], ["system:school", "School"], ["store:gadget", "Gadgets"], ["system:pos", "POS"]],
  [["system:restaurant", "Restaurant"], ["store:company", "Company site"], ["system:property", "Property"], ["store:grocery", "Grocery"]],
];

/** Tilted columns of screens that never stop moving. */
export function ScreenWall({ className, isSlow = false }: { className?: string; isSlow?: boolean }) {
  return (
    <div aria-hidden="true" className={cn("wall", className)}>
      {COLUMNS.map((column, i) => (
        <div key={i} className="wall-column" style={isSlow ? { animationDuration: "66s", animationDirection: i === 1 ? "normal" : "reverse" } : { animationDuration: `${[56, 46, 64][i]}s` }}>
          {[...column, ...column].map(([preview, label], n) => (
            <div key={n} className="mb-5 overflow-hidden rounded-2xl bg-white text-ink shadow-[0_14px_34px_-18px_rgb(11_29_75/0.5)]">
              <MiniScreen preview={preview} className="aspect-[16/10]" />
              <p className="px-4 py-2.5 text-lg font-semibold">{label}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function WallBanner({ banner, product }: BannerProps) {
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "h-[560px] bg-[#dff0e6] text-ink lg:h-[525px]")}>
      <ScreenWall className="absolute inset-x-0 bottom-0 top-[230px] lg:left-[38%] lg:top-0" />
      <div aria-hidden="true" className="absolute inset-y-0 left-[38%] hidden w-[14%] bg-gradient-to-r from-[#dff0e6] to-transparent lg:block" />
      <div className="relative px-5 pt-7 lg:flex lg:h-full lg:w-[42%] lg:flex-col lg:justify-center lg:px-[55px] lg:pt-0">
        <BannerTitle banner={banner} />
        <BannerActions banner={banner} product={product} className="mt-5" />
      </div>
    </section>
  );
}
