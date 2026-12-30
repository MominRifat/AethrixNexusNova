import type { Project } from "@/lib/store-types";
import { isConcept } from "@/lib/case-study";
import { cn } from "@/lib/utils";

/** Says whether this was made for a client or is a design of our own. */
export function CaseLabel({ project, className }: { project: Project; className?: string }) {
  const label = isConcept(project.title) ? "Our own concept" : project.url ? "Live website" : "";
  if (!label) return null;
  return <span className={cn("inline-flex w-fit items-center rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-deep", className)}>{label}</span>;
}
