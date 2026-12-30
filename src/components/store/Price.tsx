import { taka } from "@/lib/store-types";
import { cn } from "@/lib/utils";

export function Price({ price, oldPrice, className }: { price: number | null; oldPrice?: number | null; className?: string }) {
  if (price === null) return <p className={cn("text-xl font-semibold text-ink", className)}>Ask for a price</p>;
  const off = oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2 text-[22px] font-bold leading-[30px] text-ink", className)}>
      <span>
        <span className="text-sm font-normal text-ink-3">From </span>
        {taka(price)}
      </span>
      {off > 0 && (
        <>
          <s className="text-sm font-medium text-ink-3">{taka(oldPrice ?? 0)}</s>
          <span className="rounded-md bg-[#ffeede] px-2 text-[13px] font-semibold leading-6 text-cart-deep">−{off}%</span>
        </>
      )}
    </p>
  );
}
