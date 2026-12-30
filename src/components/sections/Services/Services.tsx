"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { NovaStage } from "@/components/three/NovaStage";
import { SkyBackdrop } from "@/components/ui/SkyBackdrop";
import { startEstimate } from "@/lib/estimate-type";
import { PROJECT_TYPES } from "@/lib/estimator-config";
import { scrollToId } from "@/lib/scroll";
import type { Service } from "@/lib/store-types";
import { cn } from "@/lib/utils";

function ServiceItem({ service, isActive }: { service: Service; isActive: boolean }) {
  const price = PROJECT_TYPES.find((t) => t.id === service.estimate)?.baseRange;
  return (
    <article
      id={`service-${service.slug}`}
      className="flex scroll-mt-[330px] flex-col justify-center border-b border-line py-8 last:border-b-0 lg:min-h-[330px] lg:scroll-mt-32"
    >
      <h3 className={cn("text-[clamp(1.6rem,2.6vw,2.3rem)] transition-colors duration-300", isActive && "text-brand")}>
        {service.title}
      </h3>
      <p className="mt-2 max-w-lg text-[1.05rem] text-ink-2">{service.summary}</p>
      <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {service.includes.map((item) => (
          <li key={item} className="flex gap-2.5 leading-snug">
            <Check size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> {item}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => (service.estimate ? startEstimate(service.estimate) : scrollToId("contact"))}
        aria-label={`${service.title}: ${price ? "see the price range" : "ask about it"}`}
        className="group mt-4 inline-flex min-h-11 items-center gap-2.5 self-start font-bold text-brand"
      >
        {price ? `From ${price.split(" – ")[0]}` : "Ask us about this"}
        <ArrowRight size={19} aria-hidden="true" className="transition-transform group-hover:translate-x-1.5" />
      </button>
    </article>
  );
}

export function Services({ services }: { services: Service[] }) {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!list.current) return;
    const items = [...list.current.children];
    // The active service is whichever one crosses a thin band below the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(items.indexOf(hit.target));
      },
      { rootMargin: "-58% 0px -40% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="pb-[clamp(40px,5vw,72px)] pt-9">
      <div className="site-container">
        <h2 className="sr-only">What we do</h2>
        <div className="grid gap-x-16 lg:grid-cols-2">
          <div className="sticky top-[72px] z-10 -mx-5 bg-paper px-5 py-3 sm:mx-0 sm:px-0 lg:top-24 lg:h-[calc(100svh-120px)] lg:max-h-[600px] lg:py-0">
            <div className="relative h-48 isolate overflow-hidden rounded-3xl sm:h-72 lg:h-full">
              <SkyBackdrop tone="deep" />
              <NovaStage active={services[active]?.scene ?? 0} className="h-full" />
              <div aria-hidden="true" className="absolute inset-x-5 bottom-4 flex gap-1.5 lg:inset-x-7 lg:bottom-7">
                {services.map((s, i) => (
                  <span
                    key={s.slug}
                    className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", i === active ? "bg-brand" : "bg-brand/25")}
                  />
                ))}
              </div>
            </div>
          </div>
          <div ref={list}>
            {services.map((service, i) => (
              <ServiceItem key={service.slug} service={service} isActive={i === active} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
