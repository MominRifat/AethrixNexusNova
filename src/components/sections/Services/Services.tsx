import Image from "next/image";
import { Check } from "lucide-react";
import { RiseList } from "@/components/store/RiseList";
import { PROJECT_TYPES } from "@/lib/estimator-config";
import type { Service } from "@/lib/store-types";
import { ServiceAction } from "./ServiceAction";

const PICTURES = 6;

function ServiceCard({ service }: { service: Service }) {
  const price = PROJECT_TYPES.find((t) => t.id === service.estimate)?.baseRange.split(" – ")[0];
  return (
    <li
      id={`service-${service.slug}`}
      className="group flex scroll-mt-28 flex-col rounded-[28px] border border-line bg-paper p-3 shadow-[0_18px_40px_-28px_rgb(11_29_75/0.45)] transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_30px_60px_-28px_rgb(31_87_209/0.5)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] bg-brand-soft">
        <Image
          src={`/showcase/service-${service.scene % PICTURES}.webp`}
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-[1.6rem] leading-tight">{service.title}</h3>
        <p className="mt-2">{service.summary}</p>
        <ul className="mb-6 mt-4 space-y-2 text-ink">
          {service.includes.map((item) => (
            <li key={item} className="flex gap-2.5 leading-snug">
              <Check size={19} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex min-h-[68px] items-end justify-between gap-3 border-t border-line pt-4">
          <p className="leading-tight text-ink">
            <span className="block text-sm text-ink-3">{price ? "From" : "Price"}</span>
            <span className="text-[1.35rem] font-semibold">{price ?? "On request"}</span>
          </p>
          <ServiceAction title={service.title} estimate={price ? service.estimate : ""} />
        </div>
      </div>
    </li>
  );
}

export function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="site-container pb-[clamp(48px,6vw,88px)] pt-[clamp(44px,5vw,72px)]">
      <h2 className="section-title">What we do</h2>
      <RiseList className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </RiseList>
    </section>
  );
}
