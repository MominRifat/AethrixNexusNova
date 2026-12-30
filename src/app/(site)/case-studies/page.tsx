import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHead } from "@/components/store/PageHead";
import { getProjects } from "@/lib/store";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Stores and software we built, and concepts we designed.",
  alternates: { canonical: "/case-studies" },
};

export default async function CaseStudiesPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHead title="Case studies" count={projects.length} />
      <ul className="site-container grid gap-6 pb-20 pt-9 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug} className={cn(p.image && "md:col-span-2 lg:col-span-3")}>
            <Link href={`/case-studies/${p.slug}`} className={cn("group flex h-full flex-col", p.image ? "lg:flex-row lg:items-center" : "rounded-3xl border border-line transition-colors hover:border-brand")}>
              {p.image && (
                <span className="relative block aspect-[783/440] overflow-hidden rounded-3xl bg-mist lg:w-[62%]">
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 780px, 100vw" className="object-cover object-left-top" />
                </span>
              )}
              <span className={cn("flex flex-1 flex-col justify-center", p.image ? "pt-5 lg:pl-12 lg:pt-0" : "p-7")}>
                <span className="text-2xl font-medium tracking-tight text-ink group-hover:text-brand">{p.title}</span>
                <span className="mt-2 block">{p.summary}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand">
                  Read more <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
