import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/** The heading on a blue 3D scene. Smaller screens get the scene below the text. */
export function ServicesHero() {
  return (
    <section aria-labelledby="services-title" className="px-2.5 pt-5 lg:px-4">
      <div className="on-ink relative isolate mx-auto max-w-[1440px] overflow-hidden rounded-[28px] bg-[#2a6bd9] text-white lg:flex lg:min-h-[520px] lg:items-center">
        <Image src="/showcase/services-wide.webp" alt="" fill priority sizes="(min-width: 1024px) 1440px, 1px" className="-z-10 hidden animate-fade object-cover object-[78%_60%] lg:block" />
        <div className="px-6 pt-8 sm:px-10 sm:pt-11 lg:w-[43%] lg:py-14 lg:pl-12 lg:pr-0 xl:pl-16">
          <h1 id="services-title" className="display animate-rise text-white">
            We build it, launch it and keep it running
          </h1>
          <p className="mt-4 max-w-md animate-rise text-lg [animation-delay:90ms]">Stores, management systems, websites, apps and AI, from one team in Dhaka.</p>
          <div className="mt-7 flex animate-rise flex-wrap gap-3 [animation-delay:180ms]">
            <ButtonLink href="#contact" variant="white" className="min-h-12">
              Talk to us <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#estimator" variant="outline" className="min-h-12">
              See prices
            </ButtonLink>
          </div>
        </div>
        <div className="relative mt-2 aspect-[1200/860] w-full [mask-image:linear-gradient(transparent,black_9%)] sm:mx-auto sm:max-w-[640px] lg:hidden">
          <Image src="/showcase/services-tall.webp" alt="" fill priority sizes="(min-width: 1024px) 1px, 100vw" className="animate-fade object-cover object-bottom" />
        </div>
      </div>
    </section>
  );
}
