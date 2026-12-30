import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SPANS = ["", "sm:col-span-2 lg:col-span-3", "sm:col-span-1 lg:col-span-2", ""];

/** Fills the free places in a row that has fewer than four products. */
export function TalkCard({ count, picture }: { count: number; picture: number }) {
  if (count < 1 || count > 3) return null;
  return (
    <li className={SPANS[count]}>
      <Link href="/contact" className="group flex h-full min-h-[340px] flex-col overflow-hidden rounded-[20px] bg-brand-soft p-2 text-ink">
        <span aria-hidden="true" className="relative block flex-1 overflow-hidden rounded-[14px]">
          <Image
            src={`/showcase/service-${picture}.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 900px, (min-width: 640px) 66vw, 276px"
            className="object-cover object-[50%_60%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </span>
        <span className={cn("block px-3 pb-3 pt-4 text-lg font-semibold leading-snug", count < 3 && "lg:flex lg:items-center lg:justify-between lg:gap-4")}>
          Need something different?
          <span className="mt-1.5 flex shrink-0 items-center gap-2 text-[15px] text-brand lg:mt-0.5">
            Talk to us <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
    </li>
  );
}
