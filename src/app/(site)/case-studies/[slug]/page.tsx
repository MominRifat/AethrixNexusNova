import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { PageHead } from "@/components/store/PageHead";
import { RichText } from "@/components/store/RichText";
import { ButtonLink } from "@/components/ui/Button";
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
  return (
    <>
      <PageHead title={project.title} crumbs={[{ label: "Case studies", href: "/case-studies" }]}>
        <p className="mt-3 max-w-2xl text-xl">{project.summary}</p>
      </PageHead>
      <div className="site-container pb-20 pt-9">
        {project.image && (
          <Image src={project.image} alt={`Screenshot of ${project.title}`} width={1280} height={664} priority className="mb-10 h-auto w-full rounded-2xl border border-line" />
        )}
        <div className="max-w-2xl">
          <RichText text={project.body} />
          <div className="mt-9 flex flex-wrap gap-3">
            {project.url && (
              <ButtonLink href={project.url} target="_blank" rel="noopener noreferrer">
                Visit the site <ExternalLink size={17} aria-hidden="true" />
              </ButtonLink>
            )}
            <ButtonLink href="/contact" variant="line">
              Build something like this
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
