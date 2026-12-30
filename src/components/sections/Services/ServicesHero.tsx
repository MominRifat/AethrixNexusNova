import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SceneHero } from "@/components/ui/SceneHero";

export function ServicesHero() {
  return (
    <SceneHero id="services-title" title="We build it, launch it and keep it running" text="Stores, management systems, websites, apps and AI, from one team in Dhaka." wide="services-wide" tall="services-tall">
      <ButtonLink href="#contact" variant="white" className="min-h-12">
        Talk to us <ArrowRight size={18} aria-hidden="true" />
      </ButtonLink>
      <ButtonLink href="#estimator" variant="outline" className="min-h-12">
        See prices
      </ButtonLink>
    </SceneHero>
  );
}
