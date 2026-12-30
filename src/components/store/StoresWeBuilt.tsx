"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { Project } from "@/lib/store-types";
import { SectionHead } from "./SectionHead";

/** Real client sites with a picture. The name beside the browser picks which one is shown. */
export function StoresWeBuilt({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  if (!project) return null;
  return (
    <section data-play="" aria-label="Stores we built" className="site-container">
      <SectionHead title="Stores we built" href="/case-studies" />
      <div className="grid gap-7 lg:grid-cols-[837fr_372fr] lg:gap-14">
        <Link href={`/case-studies/${project.slug}`} tabIndex={-1} aria-hidden="true" className="group block h-[300px] overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#dbe6fd,#a9c4f8)] px-5 pt-5 lg:h-[560px] lg:px-11 lg:pt-11">
          <div key={project.slug} className="flex h-full animate-rise flex-col overflow-hidden rounded-t-[14px] bg-paper shadow-[0_20px_50px_-20px_rgb(11_29_75/0.4)] transition-transform duration-500 group-hover:-translate-y-2">
            <div className="flex h-9 shrink-0 items-center gap-1.5 px-4">
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
              ))}
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden [container-type:size]">
              <Image src={project.image} alt="" width={1500} height={900} sizes="(min-width: 1024px) 750px, 100vw" className="store-tour loop h-auto min-h-full w-full object-cover object-left-top" />
            </div>
          </div>
        </Link>
        <ul className="flex flex-col justify-center">
          {projects.map((p, i) => (
            <li key={p.slug} className="border-b border-line py-5 first:pt-0 last:border-0">
              {i === index ? (
                <>
                  <h3 className="text-[28px]">{p.title}</h3>
                  <p className="mt-2">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <ButtonLink href={`/case-studies/${p.slug}`}>
                      Read the story <ArrowRight size={16} aria-hidden="true" />
                    </ButtonLink>
                    {p.url && (
                      <ButtonLink href={p.url} target="_blank" rel="noopener noreferrer" variant="line">
                        Visit the store
                      </ButtonLink>
                    )}
                  </div>
                </>
              ) : (
                <button type="button" onClick={() => setIndex(i)} className="min-h-11 text-left text-xl font-semibold text-ink-3 transition-colors hover:text-ink">
                  {p.title}
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
