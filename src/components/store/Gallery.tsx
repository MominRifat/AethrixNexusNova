"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, X } from "lucide-react";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { GalleryArt, GalleryThumb, VIEW_LABELS, viewsOf } from "./GalleryArt";

const round = "absolute z-[1] grid h-11 w-11 place-items-center rounded-full bg-paper text-brand shadow-[0_6px_18px_-4px_rgb(11_29_75/0.35)] transition-colors hover:bg-brand-soft disabled:invisible";

/** Product pictures. On wide screens they stay in view while the details beside them scroll. */
export function Gallery({ product }: { product: Product }) {
  const views = viewsOf(product);
  const [index, setIndex] = useState(0);
  const [isLarge, setIsLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const view = views[index];
  const label = `${product.name}: ${VIEW_LABELS[view].toLowerCase()}`;
  const isDrawn = !["photo", "icon"].includes(view);

  const arrows = views.length > 1 && (
    <>
      <button type="button" aria-label="Previous picture" disabled={index === 0} onClick={() => setIndex(index - 1)} className={cn(round, "left-3 top-1/2 -translate-y-1/2 max-sm:hidden")}>
        <ChevronLeft size={21} />
      </button>
      <button type="button" aria-label="Next picture" disabled={index === views.length - 1} onClick={() => setIndex(index + 1)} className={cn(round, "right-3 top-1/2 -translate-y-1/2 max-sm:hidden")}>
        <ChevronRight size={21} />
      </button>
    </>
  );

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row lg:sticky lg:top-[100px]">
      {views.length > 1 && (
        <div role="group" aria-label="Pictures" className="flex gap-2.5 sm:flex-col">
          {views.map((v, i) => (
            <button
              key={v}
              type="button"
              aria-label={VIEW_LABELS[v]}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn("h-[72px] w-[72px] overflow-hidden rounded-[14px] border-2 transition-colors xl:h-20 xl:w-20", i === index ? "border-brand" : "border-line hover:border-brand/50")}
            >
              <GalleryThumb product={product} view={v} />
            </button>
          ))}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="relative aspect-[1/0.92] w-full overflow-hidden rounded-[20px] border border-line lg:max-h-[calc(100dvh-240px)] lg:min-h-[340px]">
          <div key={view} role="img" aria-label={label} className="h-full animate-fade">
            <GalleryArt product={product} view={view} />
          </div>
          {arrows}
          <button
            type="button"
            aria-label="See it larger"
            onClick={() => {
              setIsLarge(true);
              dialog.current?.showModal();
            }}
            className={cn(round, "bottom-3 right-3")}
          >
            <Maximize size={19} />
          </button>
        </div>
        {isDrawn && <p className="mt-2 text-sm">Example screens with sample data. Yours is designed for you.</p>}
      </div>

      <dialog
        ref={dialog}
        aria-label={label}
        onClose={() => setIsLarge(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setIndex(Math.min(index + 1, views.length - 1));
          if (e.key === "ArrowLeft") setIndex(Math.max(index - 1, 0));
        }}
        className="m-auto h-[min(92dvh,900px)] w-[min(96vw,1400px)] max-h-none max-w-none overflow-hidden rounded-[20px] bg-paper backdrop:bg-[#040a1e]/80"
      >
        {isLarge && (
          <>
            <GalleryArt product={product} view={view} />
            {arrows}
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={cn(round, "right-3 top-3")}>
              <X size={21} />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
