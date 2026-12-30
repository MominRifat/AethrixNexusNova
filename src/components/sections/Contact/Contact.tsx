import { Clock, FileCode2, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { ContactForm } from "./ContactForm";
import { ContactScene } from "./ContactScene";
import { ContactWays } from "./ContactWays";

const ICONS = [Clock, FileCode2, ShieldCheck];

/** The greeting and the form side by side, then other ways to reach us. */
export function Contact({ level = "h2" }: { level?: "h1" | "h2" }) {
  return (
    <section id="contact" className="scroll-mt-20 px-2.5 pb-12 pt-2 lg:px-4 lg:pb-16">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-2.5 rounded-[34px] bg-mist p-2.5 xl:grid-cols-[minmax(0,0.86fr)_minmax(0,1fr)]">
        <ContactScene level={level} />
        <ContactForm />
      </div>
      <div className="site-container mt-8 lg:mt-10">
        <ContactWays />
        <dl className="mt-8 grid gap-6 border-t border-line pt-8 md:grid-cols-3 md:gap-8">
          {SITE_CONFIG.commitments.map((c, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div key={c.title} className="grid grid-cols-[24px_1fr] content-start gap-x-3.5">
                <Icon size={23} aria-hidden="true" className="row-span-2 mt-0.5 text-brand" />
                <dt className="font-semibold text-ink">{c.title}</dt>
                <dd className="text-[15px]">{c.description}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
