import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ArchitecturePlan } from "@/lib/architect/types";
import { prefillContactForm } from "@/lib/contact-prefill";

export function PlanResult({ plan, isLive }: { plan: ArchitecturePlan; isLive: boolean }) {
  const discuss = () =>
    prefillContactForm({
      scopeText: `Plan from the AI planner\n${plan.summary}\nTools: ${plan.stack.slice(0, 5).join(", ")}\nTimeline: ${
        plan.milestones[plan.milestones.length - 1]?.weeks ?? "To be decided"
      }`,
      source: "lab",
    });

  return (
    <div className="mt-14 animate-rise rounded-[28px] bg-paper p-6 text-ink sm:p-10">
      <p className="text-ink-2">{isLive ? "Written by Gemini for your idea" : "Sample plan, matched to your topic"}</p>
      <p className="mt-2 max-w-4xl text-[1.3rem] font-medium leading-snug">{plan.summary}</p>

      <div className="mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="text-xl">Parts of the system</h3>
          <dl className="mt-3 border-t-2 border-brand">
            {plan.layers.map((layer) => (
              <div key={layer.name} className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold">{layer.name}</dt>
                <dd className="text-ink-2">{layer.components.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-ink-2">
            <span className="font-semibold text-ink">Tools:</span> {plan.stack.join(", ")}
          </p>
        </div>

        <div>
          <h3 className="text-xl">Timeline</h3>
          <ol className="mt-3 border-t-2 border-brand">
            {plan.milestones.map((m) => (
              <li key={m.title} className="border-b border-line py-3.5">
                <span className="block font-semibold">{m.weeks}</span>
                <span className="text-ink-2">{m.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <h3 className="mt-10 text-xl">Assumptions</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
        {plan.assumptions.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
        <p className="max-w-md text-ink-2">A starting point, not a quote. We confirm scope and price after a call.</p>
        <Button onClick={discuss}>
          Send this plan to us <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
