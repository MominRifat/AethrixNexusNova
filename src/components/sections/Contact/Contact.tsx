import { Clock, FileCode2, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { ContactForm } from "./ContactForm";
import { ContactWays } from "./ContactWays";

const ICONS = [Clock, FileCode2, ShieldCheck];

export function Contact() {
  return (
    <section id="contact" className="site-container section-y scroll-mt-24">
      <h2 className="section-title">Tell us about your project</h2>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <ContactForm />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:sticky lg:top-28">
          <ContactWays />
          <dl className="space-y-5 rounded-[24px] bg-ink p-6 text-white/85">
            {SITE_CONFIG.commitments.map((c, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <div key={c.title} className="grid grid-cols-[24px_1fr] gap-x-3.5">
                  <Icon size={22} aria-hidden="true" className="row-span-2 mt-0.5 text-mint" />
                  <dt className="font-semibold text-white">{c.title}</dt>
                  <dd className="text-[15px]">{c.description}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
