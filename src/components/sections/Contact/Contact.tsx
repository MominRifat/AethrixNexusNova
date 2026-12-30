import { Calendar, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SkyBackdrop } from "@/components/ui/SkyBackdrop";
import { SITE_CONFIG, whatsappLink } from "@/lib/site-config";
import { getSettings } from "@/lib/store";
import { ContactForm } from "./ContactForm";

export async function Contact() {
  const settings = await getSettings();
  const whatsapp = whatsappLink(settings.whatsapp);

  return (
    <section id="contact" className="on-ink section-y relative isolate overflow-hidden bg-brand text-white">
      <SkyBackdrop tone="text" />
      <div className="site-container grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="display">
            <span lang="bn" className="block leading-[1.2]">
              চলুন, কথা বলি।
            </span>
          </h2>
          <p className="mt-4 max-w-md text-[1.15rem]">
            Tell us about your project in Bangla or English. A few lines are enough to start.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {whatsapp && (
              <ButtonLink href={whatsapp} target="_blank" rel="noopener noreferrer" variant="white">
                <MessageCircle size={19} aria-hidden="true" /> WhatsApp us
              </ButtonLink>
            )}
            {SITE_CONFIG.calendarUrl && (
              <ButtonLink href={SITE_CONFIG.calendarUrl} target="_blank" rel="noopener noreferrer" variant="outline">
                <Calendar size={19} aria-hidden="true" /> Book a call
              </ButtonLink>
            )}
          </div>

          <address className="not-italic">
            <a
              href={`mailto:${settings.email}`}
              className="text-xl font-bold underline decoration-2 underline-offset-[6px] hover:decoration-4"
            >
              {settings.email}
            </a>
            <span className="mt-3 block">{settings.location}</span>
          </address>

          <dl className="mt-10 max-w-md space-y-5 border-t border-white/40 pt-6">
            {SITE_CONFIG.commitments.map((c) => (
              <div key={c.title}>
                <dt className="font-bold">{c.title}</dt>
                <dd>{c.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
