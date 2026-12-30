import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHead({ title, href, className, children }: { title: string; href?: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("mb-5 flex min-h-11 items-center justify-between gap-6 lg:mb-7", className)}>
      <h2 className="section-title">{title}</h2>
      {(href || children) && (
        <div className="flex shrink-0 items-center gap-2">
          {href && (
            <Link href={href} className="mr-2 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-brand hover:underline">
              View all <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
