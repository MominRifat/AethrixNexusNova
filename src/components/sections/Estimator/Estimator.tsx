"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Globe, LayoutDashboard, ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { prefillContactForm } from "@/lib/contact-prefill";
import { subscribeEstimateType } from "@/lib/estimate-type";
import { BUDGET_BANDS, PROJECT_TYPES, SCALE_TIERS, TIMELINE_OPTIONS, TYPICAL_DELIVERABLES } from "@/lib/estimator-config";
import { ChoiceGroup } from "./ChoiceGroup";
import { RollingRange } from "./RollingRange";

const ICONS = { Globe, ShoppingBag, LayoutDashboard, Sparkles };

const amounts = (range: string) => (range.match(/[\d,]+/g) ?? []).map((n) => Number(n.replace(/,/g, "")));
const pick = <T extends { id: string }>(list: T[], id: string) => list.find((item) => item.id === id) ?? list[0];

/** The range for this size, with the same multipliers the products use. */
function rangeFor(baseRange: string, multiplier: number): string {
  const [low, high] = amounts(baseRange).map((n) => `৳${Math.round(n * multiplier).toLocaleString("en-US")}`);
  return `${low} – ${high}${baseRange.endsWith("+") ? "+" : ""}`;
}

/** The highest budget band that starts at or below the price. */
const bandFor = (price: number) => BUDGET_BANDS.findLast((b) => amounts(b.range)[0] <= price) ?? BUDGET_BANDS[0];

export function Estimator() {
  const [typeId, setTypeId] = useState(PROJECT_TYPES[0].id);
  const [scaleId, setScaleId] = useState(SCALE_TIERS[0].id);
  const [timelineId, setTimelineId] = useState(TIMELINE_OPTIONS[1].id);
  useEffect(() => subscribeEstimateType(setTypeId), []);

  const type = pick(PROJECT_TYPES, typeId);
  const scale = pick(SCALE_TIERS, scaleId);
  const timeline = pick(TIMELINE_OPTIONS, timelineId);
  const range = rangeFor(type.baseRange, scale.multiplier);

  const send = () =>
    prefillContactForm({
      scopeText: `Project: ${type.title}\nSize: ${scale.title}\nTimeline: ${timeline.title}\nPrice range: ${range}\n\nAbout the project: `,
      budgetBand: bandFor(amounts(range)[0]).id,
      source: "estimator",
    });

  return (
    <section id="estimator" className="site-container pb-[clamp(48px,6vw,88px)]">
      <h2 className="section-title">What it costs</h2>
      <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6 rounded-[28px] border border-line p-5 sm:p-8">
          <fieldset>
            <legend className="font-semibold text-ink">What are you building?</legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {PROJECT_TYPES.map((t) => {
                const Icon = ICONS[t.iconName];
                return (
                  <label
                    key={t.id}
                    className="flex h-[136px] cursor-pointer flex-col justify-between rounded-2xl border border-[#c9d1e0] p-3.5 font-semibold max-[350px]:p-2.5 max-[350px]:text-[15px] leading-tight text-ink sm:h-[118px] sm:p-4 transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
                  >
                    <input type="radio" name="estimate-type" value={t.id} checked={typeId === t.id} onChange={() => setTypeId(t.id)} className="sr-only" />
                    <Icon size={26} aria-hidden="true" className="text-brand" />
                    {t.title}
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div>
            <ChoiceGroup name="scale" legend="How big is the first version?" value={scaleId} onChange={setScaleId} options={SCALE_TIERS} />
            <p className="mt-2 min-h-[3em] text-[15px] sm:min-h-0">{scale.description}</p>
          </div>
          <ChoiceGroup name="timeline" legend="When do you need it?" value={timelineId} onChange={setTimelineId} options={TIMELINE_OPTIONS} />
        </div>

        <aside aria-label="Your price range" className="on-ink flex flex-col rounded-[28px] bg-brand p-6 text-white sm:p-9">
          <div aria-live="polite">
            <p className="text-lg">
              {type.title}, {scale.title.toLowerCase()}
            </p>
            <p className="mt-2 text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight"><RollingRange range={range} /></p>
            <p className="mt-3 text-sky">A usual starting range. We agree the final price with you after a call.</p>
          </div>
          <ul className="my-7 divide-y divide-white/20 border-y border-white/20">
            {TYPICAL_DELIVERABLES.map((item) => (
              <li key={item} className="flex gap-3 py-3 leading-snug">
                <Check size={19} className="mt-0.5 shrink-0 text-mint" aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
          <Button variant="white" onClick={send} className="mt-auto min-h-[52px] w-full">
            Send this to us <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </aside>
      </div>
    </section>
  );
}
