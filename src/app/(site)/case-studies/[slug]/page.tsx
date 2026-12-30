import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CaseCard } from "@/components/case-studies/CaseCard";
import { CaseCover } from "@/components/case-studies/CaseCover";
import { CaseLabel } from "@/components/case-studies/CaseLabel";
import { Breadcrumb } from "@/components/store/PageHead";
import { RichText } from "@/components/store/RichText";
import { SectionHead } from "@/components/store/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { plainTitle, readStory } from "@/lib/case-study";
import { getProjects } from "@/lib/store";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return (await getProjects()).find((p) => p.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await find(props);
  return project ? { title: project.title, description: project.summary, alternates: { canonical: `/case-studies/${project.slug}` } } : {};
}

export default async function CaseStudyPage(props: Props) {
  const project = await find(props);
  if (!project) notFound();
  const title = plainTitle(project.title);
  const { intro, sections, tools } = readStory(project.body);
  const others = (await getProjects()).filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="site-container pb-24 pt-[30px]">
      <Breadcrumb title={title} crumbs={[{ label: "Case studies", href: "/case-studies" }]} />

      <div className="mt-6 grid items-center gap-x-14 gap-y-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
        <div className="order-2 lg:order-1">
          <CaseLabel project={project} />
          <h1 className="display mt-4">{title}</h1>
          <p className="mt-4 text-xl leading-snug">{project.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              Build something like this <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
            {project.url && (
              <ButtonLink href={project.url} target="_blank" rel="noopener noreferrer" variant="line">
                Visit the site <ExternalLink size={17} aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        </div>
        <CaseCover project={project} isFirst sizes="(min-width: 1024px) 720px, 100vw" className="order-1 aspect-[3/2] rounded-[28px] lg:order-2" />
      </div>

      <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2">
        {sections.map((s, i) => (
          <section key={s.title} className={i % 2 ? "rounded-[24px] bg-brand-soft p-6 lg:p-9" : "rounded-[24px] bg-mist p-6 lg:p-9"}>
            <h2 className="mb-3 text-2xl">{s.title}</h2>
            <RichText text={s.text} />
          </section>
        ))}
        {(intro || tools.length > 0) && (
          <div className="grid items-center gap-x-14 gap-y-5 rounded-[24px] border border-line p-6 lg:col-span-2 lg:grid-cols-2 lg:p-9">
            {intro && <RichText text={intro} />}
            {tools.length > 0 && (
              <section aria-labelledby="built-with">
                <h2 id="built-with" className="text-lg">
                  Built with
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li key={tool} className="rounded-full bg-brand-soft px-4 py-1.5 text-[15px] font-semibold text-brand-deep">
                      {tool}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>

      {others.length > 0 && (
        <section aria-label="More case studies" className="mt-14 lg:mt-20">
          <SectionHead title="More case studies" href="/case-studies" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <CaseCard project={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
