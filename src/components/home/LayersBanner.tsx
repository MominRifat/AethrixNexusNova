import { ScreenPlanes } from "@/components/store/MiniScreen";
import { cn } from "@/lib/utils";
import { BannerActions, bannerBox, type BannerProps } from "./BannerParts";

/** Names pointing at the parts of the screen, by the kind of screen. */
const NOTES = {
  system: [["Today's numbers", "top-[15%]"], ["Clear charts", "top-[46%]"], ["Latest work", "top-[85%]"]],
  store: [["Menu and search", "top-[13%]"], ["Your offer", "top-[32%]"], ["Your products", "top-[62%]"]],
} as const;

/** A tilted screen that pulls apart into layers, then stands up as one page. */
export function LayersBanner({ banner, product }: BannerProps) {
  const preview = product && !product.preview.startsWith("icon") ? product.preview : "system:restaurant";
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "h-[560px] bg-[linear-gradient(#edf0fa,#f3f7ff)] text-ink md:h-[700px] lg:h-[792px]")}>
      <div className="relative z-10 px-5 pt-7 lg:max-w-[330px] lg:px-8 lg:pt-9">
        <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.03em] lg:text-[44px]">{banner.title}</h2>
        <p className="mt-2 max-w-[480px]">{banner.summary}</p>
        <BannerActions banner={banner} product={product} className="mt-3 lg:flex-col lg:items-start" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-5 top-[230px] [perspective:2400px] md:inset-x-16 lg:left-[27%] lg:right-auto lg:top-[84px] lg:w-[58%]">
        <ScreenPlanes preview={preview} className="aspect-[16/13]" />
        {NOTES[preview.startsWith("store") ? "store" : "system"].map(([text, place]) => (
          <p key={text} className={cn("in in-show absolute left-full hidden items-center whitespace-nowrap text-[15px] font-semibold text-brand [--late:2.1s] lg:flex", place)}>
            <span className="in in-line mr-2 h-px w-7 origin-left bg-brand [--late:2.15s]" /> {text}
          </p>
        ))}
      </div>
    </section>
  );
}
