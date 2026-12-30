import { ArrowUpRight, Calendar, Mail, MapPin, MessageCircle, type LucideIcon } from "lucide-react";
import { SITE_CONFIG, whatsappLink } from "@/lib/site-config";
import { getSettings } from "@/lib/store";
import { cn } from "@/lib/utils";

interface Way {
  icon: LucideIcon;
  label: string;
  text: string;
  href: string;
  tint: string;
}

/** Every other way to reach us. WhatsApp and calls appear once they are filled in. */
export async function ContactWays() {
  const { email, location, whatsapp } = await getSettings();
  const chat = whatsappLink(whatsapp);
  const ways: Way[] = [
    ...(chat ? [{ icon: MessageCircle, label: "WhatsApp", text: `+${whatsapp}`, href: chat, tint: "bg-mint text-ink" }] : []),
    { icon: Mail, label: "Email", text: email, href: `mailto:${email}`, tint: "bg-brand text-white" },
    ...(SITE_CONFIG.calendarUrl ? [{ icon: Calendar, label: "Book a call", text: "Pick a time that suits you", href: SITE_CONFIG.calendarUrl, tint: "bg-ink text-white" }] : []),
    {
      icon: MapPin,
      label: "Office",
      text: location,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
      tint: "bg-cart text-white",
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      {ways.map(({ icon: Icon, label, text, href, tint }) => (
        <li key={label} className="reveal-card">
          <a
            href={href}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="group flex h-full items-center gap-4 rounded-[24px] border border-line bg-paper p-5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_44px_-26px_rgb(31_87_209/0.55)]"
          >
            <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-[18px] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105", tint)}>
              <Icon size={24} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm">{label}</span>
              <span className="block break-words text-[17px] font-semibold leading-snug text-ink">{text}</span>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
