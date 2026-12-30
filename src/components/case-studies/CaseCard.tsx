import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/store-types";
import { plainTitle } from "@/lib/case-study";
import { CaseCover } from "./CaseCover";
import { CaseLabel } from "./CaseLabel";

export function CaseCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/case-studies/${project.slug}`}
      className="group flex h-full flex-col rounded-[28px] border border-line bg-paper p-3 shadow-[0_18px_40px_-28px_rgb(11_29_75/0.45)] transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_30px_60px_-28px_rgb(31_87_209/0.5)]"
    >
      <CaseCover project={project} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="aspect-[3/2] rounded-[20px]" />
      <span className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <CaseLabel project={project} />
        <span className="mt-3 text-[22px] font-semibold leading-snug tracking-tight text-ink">{plainTitle(project.title)}</span>
        <span className="mt-1.5">{project.summary}</span>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-semibold text-brand">
          Read more <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  );
}
