import Image from "next/image";
import type { Project } from "@/lib/store-types";
import { isConcept, plainTitle } from "@/lib/case-study";
import { cn } from "@/lib/utils";

interface CaseCoverProps {
  project: Project;
  sizes: string;
  /** Set on the first picture of a page, so it loads right away. */
  isFirst?: boolean;
  className?: string;
}

/** A concept shows its drawing edge to edge. A real site sits in a browser window. */
export function CaseCover({ project, sizes, isFirst = false, className }: CaseCoverProps) {
  const zoom = "transition-transform duration-700 ease-out group-hover:scale-[1.04]";
  if (!project.image) {
    return (
      <div aria-hidden="true" className={cn("grid place-items-center overflow-hidden bg-[linear-gradient(150deg,#2f6bea,#0b1d4b)] p-6", className)}>
        <span className="text-center text-3xl font-semibold text-white/90">{plainTitle(project.title)}</span>
      </div>
    );
  }
  if (isConcept(project.title) || !project.url) {
    return (
      <div className={cn("relative overflow-hidden bg-brand-soft", className)}>
        <Image src={project.image} alt="" fill sizes={sizes} priority={isFirst} className={cn("object-cover", zoom)} />
      </div>
    );
  }
  return (
    <div className={cn("relative overflow-hidden bg-[radial-gradient(circle_at_75%_10%,#7da8ff,#2a6bd9_55%)] pl-[7%] pt-[7%]", className)}>
      <div className={cn("flex h-full origin-bottom-right flex-col overflow-hidden rounded-tl-[14px] bg-paper shadow-[0_24px_60px_-18px_rgb(4_10_30/0.65)]", zoom)}>
        <div aria-hidden="true" className="flex h-8 shrink-0 items-center gap-1.5 px-4">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
          ))}
        </div>
        <div className="relative min-h-0 flex-1">
          <Image src={project.image} alt={`Home page of ${project.title}`} fill sizes={sizes} priority={isFirst} className="object-cover object-left-top" />
        </div>
      </div>
    </div>
  );
}
