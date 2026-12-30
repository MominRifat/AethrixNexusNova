import { ArrowRight, ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Price } from "@/components/store/Price";
import type { Banner, Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";

export interface BannerProps {
  banner: Banner;
  /** The product the banner links to, when it links to one. Its price is shown. */
  product?: Product;
}

export function BannerTitle({ banner, className }: { banner: Banner; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-current lg:text-[35px]">{banner.title}</h2>
      <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.5] lg:text-[16.7px]">{banner.summary}</p>
    </div>
  );
}

export function BannerActions({ banner, product, isDark = false, className }: BannerProps & { isDark?: boolean; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-3", className)}>
      {product && product.price !== null && (
        <Price price={product.price} oldPrice={product.oldPrice} className={isDark ? "text-white [&_s]:text-white/75 [&_span]:text-white" : "[&_span]:text-ink"} />
      )}
      <ButtonLink href={banner.link} variant={isDark ? "white" : "brand"} aria-label={`${banner.button}: ${banner.title}`}>
        {banner.button} <ArrowRight size={16} aria-hidden="true" />
      </ButtonLink>
      {product?.demoUrl && (
        <ButtonLink href={product.demoUrl} target="_blank" rel="noopener noreferrer" variant={isDark ? "outline" : "line"}>
          <ExternalLink size={16} aria-hidden="true" /> Live demo
        </ButtonLink>
      )}
    </div>
  );
}

export const bannerBox = "relative overflow-hidden rounded-3xl";

export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("overflow-hidden rounded-[2rem] border-[7px] border-[#10131c] bg-white shadow-[0_24px_50px_-20px_rgb(11_29_75/0.6)]", className)}>{children}</div>;
}

export function WindowBar() {
  return (
    <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-line bg-white px-4">
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
        <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
      ))}
    </div>
  );
}
