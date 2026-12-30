import { MiniScreen, accentOf } from "@/components/store/MiniScreen";
import { cn } from "@/lib/utils";
import { BannerActions, bannerBox, type BannerProps } from "./BannerParts";

const LAYERS = ["opacity-30", "opacity-65", ""];

/** One screen pulled apart into tilted layers that lift as the banner comes into view. */
export function LayersBanner({ banner, product }: BannerProps) {
  const preview = product && !product.preview.startsWith("icon") ? product.preview : "system:restaurant";
  return (
    <section aria-label={banner.title} className={cn(bannerBox, "h-[640px] bg-[linear-gradient(#edf0fa,#f3f7ff)] text-ink lg:h-[792px]")}>
      <div className="relative z-10 px-5 pt-7 lg:px-8 lg:pt-9">
        <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.03em] lg:text-[48px]">{banner.title}</h2>
        <p className="mt-2 max-w-[480px]">{banner.summary}</p>
        <BannerActions banner={banner} product={product} className="mt-3 lg:flex-col lg:items-start" />
      </div>
      <div aria-hidden="true" className="layers absolute left-[8%] top-[395px] w-[96%] lg:left-[27%] lg:top-[215px] lg:w-[720px]" style={{ "--glow": accentOf(preview) } as React.CSSProperties}>
        {LAYERS.map((tone, i) => (
          <div key={i} className={cn("layer", tone)} style={{ "--z": i } as React.CSSProperties}>
            <MiniScreen preview={preview} className="aspect-[16/10] rounded-xl bg-white shadow-[0_30px_60px_-24px_rgb(11_29_75/0.5)]" />
          </div>
        ))}
      </div>
    </section>
  );
}
