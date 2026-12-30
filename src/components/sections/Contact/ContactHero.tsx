import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/site-config";
import { getSettings } from "@/lib/store";

export async function ContactHero() {
  const whatsapp = whatsappLink((await getSettings()).whatsapp);

  return (
    <section aria-labelledby="contact-title" className="px-2.5 pt-2 lg:px-4">
      <div className="on-ink relative isolate overflow-hidden rounded-[28px] bg-[#2a6bd9] text-white">
        <div className="relative h-[230px] sm:aspect-[1800/860] sm:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]">
          <Image src="/showcase/contact.webp" alt="" fill priority sizes="100vw" className="animate-fade object-cover object-[88%_50%]" />
        </div>
        <div className="px-6 pb-9 pt-7 sm:px-10 lg:flex lg:min-h-[clamp(420px,38vw,600px)] lg:max-w-[50%] lg:flex-col lg:justify-center lg:py-14 lg:pl-20 lg:pr-0">
          <h1 id="contact-title" className="animate-rise text-white">
            <span className="block text-[17px] font-semibold tracking-normal">Contact us</span>
            <span lang="bn" className="display mt-2 block leading-[1.25] text-white">
              চলুন, কথা বলি।
            </span>
          </h1>
          <p className="mt-3 max-w-[400px] animate-rise text-[1.15rem] [animation-delay:90ms]">
            Tell us about your project in Bangla or English. A few lines are enough to start.
          </p>
          <div className="mt-6 flex animate-rise flex-wrap gap-3 [animation-delay:180ms]">
            <ButtonLink href="#contact" variant="white">
              Write to us <ArrowDown size={18} aria-hidden="true" />
            </ButtonLink>
            {whatsapp && (
              <ButtonLink href={whatsapp} target="_blank" rel="noopener noreferrer" variant="outline">
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
