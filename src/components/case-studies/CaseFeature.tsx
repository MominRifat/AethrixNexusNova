import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { Project } from "@/lib/store-types";
import { readStory } from "@/lib/case-study";
import { CaseCover } from "./CaseCover";
import { CaseLabel } from "./CaseLabel";

/** Work for a real client, large, on the site's navy. */
export function CaseFeature({ project, isFirst }: { project: Project; isFirst: boolean }) {
  const { intro, tools } = readStory(project.body);
  return (
    <article className="on-ink grid overflow-hidden rounded-[28px] bg-ink text-white/85 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
      <div className="order-2 flex flex-col justify-center p-6 sm:p-9 lg:order-1 lg:p-12">
        <CaseLabel project={project} className="bg-mint text-ink" />
        <h2 className="mt-4 text-[1.9rem] leading-tight text-white! lg:text-[2.6rem]">{project.title}</h2>
        <p className="mt-3 text-lg">{project.summary}</p>
        {intro && <p className="mt-3">{intro}</p>}
        {tools.length > 0 && <p className="mt-4 text-[15px] font-medium text-white/70">{tools.join(" · ")}</p>}
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={`/case-studies/${project.slug}`} variant="white">
            Read the story <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
          {project.url && (
            <ButtonLink href={project.url} target="_blank" rel="noopener noreferrer" variant="outline">
              Visit the site <ExternalLink size={17} aria-hidden="true" />
            </ButtonLink>
          )}
        </div>
      </div>
      <Link href={`/case-studies/${project.slug}`} tabIndex={-1} aria-hidden="true" className="group order-1 block lg:order-2">
        <CaseCover project={project} isFirst={isFirst} sizes="(min-width: 1024px) 720px, 100vw" className="h-[240px] sm:h-[380px] lg:h-full lg:min-h-[500px]" />
      </Link>
    </article>
  );
}
