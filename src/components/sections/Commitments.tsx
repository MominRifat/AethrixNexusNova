import { Clock, FileCode2, ShieldCheck } from "lucide-react";
import { RiseList } from "@/components/store/RiseList";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const ICONS = [Clock, FileCode2, ShieldCheck];

export function Commitments({ className }: { className?: string }) {
  return (
    <RiseList as="dl" className={cn("grid gap-6 rounded-[24px] bg-ink p-6 text-white/85 md:grid-cols-3 md:gap-8 lg:p-8", className)}>
      {SITE_CONFIG.commitments.map((c, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <div key={c.title} className="grid grid-cols-[24px_1fr] content-start gap-x-3.5">
            <Icon size={23} aria-hidden="true" className="row-span-2 mt-0.5 text-mint" />
            <dt className="font-semibold text-white">{c.title}</dt>
            <dd className="text-[15px]">{c.description}</dd>
          </div>
        );
      })}
    </RiseList>
  );
}
