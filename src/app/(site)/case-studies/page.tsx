import type { Metadata } from "next";
import { CaseCard } from "@/components/case-studies/CaseCard";
import { CaseFeature } from "@/components/case-studies/CaseFeature";
import { PageHead } from "@/components/store/PageHead";
import { RiseList } from "@/components/store/RiseList";
import { isConcept } from "@/lib/case-study";
import { getProjects } from "@/lib/store";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Stores and software we built, and concepts we designed.",
  alternates: { canonical: "/case-studies" },
};

export default async function CaseStudiesPage() {
  const projects = await getProjects();
  const work = projects.filter((p) => !isConcept(p.title));
  const concepts = projects.filter((p) => isConcept(p.title));
  return (
    <>
      <PageHead title="Case studies">
        <p className="mt-3 max-w-2xl text-lg">What we built for clients, and ideas we designed ourselves to work out a hard problem.</p>
      </PageHead>
      <div className="site-container pb-24 pt-8">
        <div className="grid gap-6">
          {work.map((p, i) => (
            <CaseFeature key={p.slug} project={p} isFirst={i === 0} />
          ))}
        </div>
        {concepts.length > 0 && (
          <section aria-labelledby="concepts" className="mt-14 first:mt-0 lg:mt-16">
            <h2 id="concepts" className="section-title">
              Concepts we designed
            </h2>
            <p className="mt-2 text-lg">Our own ideas, not client projects.</p>
            <RiseList className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {concepts.map((p) => (
                <li key={p.slug}>
                  <CaseCard project={p} />
                </li>
              ))}
            </RiseList>
          </section>
        )}
      </div>
    </>
  );
}
