import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Commitments } from "@/components/sections/Commitments";
import { Team } from "@/components/sections/Team/Team";
import { Breadcrumb } from "@/components/store/PageHead";
import { ButtonLink } from "@/components/ui/Button";
import { SceneHero } from "@/components/ui/SceneHero";
import { getSettings } from "@/lib/store";

export const metadata: Metadata = {
  title: "About us",
  description: "Aethrix Nexus Nova is a software company in Dhaka run by its three founders.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { intro } = await getSettings();
  return (
    <>
      <div className="site-container pt-[30px]">
        <Breadcrumb title="About us" />
      </div>
      <SceneHero id="about-title" title="Three founders, one team in Dhaka" text={`We design, build and look after software for businesses. ${intro}`} wide="about-wide" tall="about-tall">
        <ButtonLink href="/contact" variant="white" className="min-h-12">
          Talk to us <ArrowRight size={18} aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href="/case-studies" variant="outline" className="min-h-12">
          See our work
        </ButtonLink>
      </SceneHero>
      <div className="pb-24 pt-[clamp(44px,5vw,72px)]">
        <Team />
        <div className="site-container">
          <Commitments className="mt-10" />
        </div>
      </div>
    </>
  );
}
