"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { prefillContactForm } from "@/lib/contact-prefill";
import { subscribeEstimateType } from "@/lib/estimate-type";
import {
  BUDGET_BANDS,
  PROJECT_TYPES,
  SCALE_TIERS,
  TIMELINE_OPTIONS,
  TYPICAL_DELIVERABLES,
} from "@/lib/estimator-config";
import { ChoiceGroup } from "./ChoiceGroup";

/** Each project type starts in the budget band with the same range. */
function bandForType(typeId: string): string {
  const range = PROJECT_TYPES.find((t) => t.id === typeId)?.baseRange;
  return (BUDGET_BANDS.find((b) => b.range === range) ?? BUDGET_BANDS[0]).id;
}

export function Estimator() {
  const [typeId, setTypeId] = useState(PROJECT_TYPES[0].id);
  const [scaleId, setScaleId] = useState(SCALE_TIERS[0].id);
  const [timelineId, setTimelineId] = useState(TIMELINE_OPTIONS[1].id);
  const [budgetId, setBudgetId] = useState(BUDGET_BANDS[0].id);

  const chooseType = (id: string) => {
    setTypeId(id);
    setBudgetId(bandForType(id));
  };

  useEffect(
    () =>
      subscribeEstimateType((id) => {
        setTypeId(id);
        setBudgetId(bandForType(id));
      }),
    []
  );

  const type = PROJECT_TYPES.find((t) => t.id === typeId) ?? PROJECT_TYPES[0];
  const scale = SCALE_TIERS.find((s) => s.id === scaleId) ?? SCALE_TIERS[0];
  const timeline = TIMELINE_OPTIONS.find((t) => t.id === timelineId) ?? TIMELINE_OPTIONS[0];
  const budget = BUDGET_BANDS.find((b) => b.id === budgetId) ?? BUDGET_BANDS[0];

  const send = () =>
    prefillContactForm({
      scopeText: `Project: ${type.title}\nSize: ${scale.title}\nTimeline: ${timeline.title}\nBudget: ${budget.range}\n\nAbout the project: `,
      budgetBand: budget.id,
      source: "estimator",
    });

  return (
    <section id="estimator" className="section-y">
      <div className="site-container">
        <h2 className="section-title reveal max-w-3xl">Get a price range in under a minute.</h2>

        <div className="mt-12 grid items-start gap-x-12 gap-y-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-10">
            <ChoiceGroup
              name="type"
              legend="What are you building?"
              value={typeId}
              onChange={chooseType}
              columns={2}
              options={PROJECT_TYPES.map((t) => ({ id: t.id, title: t.title, text: t.tagline }))}
            />
            <ChoiceGroup
              name="scale"
              legend="How big is the first version?"
              value={scaleId}
              onChange={setScaleId}
              columns={3}
              options={SCALE_TIERS.map((s) => ({ id: s.id, title: s.title, text: s.description }))}
            />
            <ChoiceGroup
              name="timeline"
              legend="When do you need it?"
              value={timelineId}
              onChange={setTimelineId}
              columns={4}
              options={TIMELINE_OPTIONS.map((t) => ({ id: t.id, title: t.title }))}
            />
            <ChoiceGroup
              name="budget"
              legend="What budget are you comfortable with?"
              value={budgetId}
              onChange={setBudgetId}
              columns={4}
              options={BUDGET_BANDS.map((b) => ({ id: b.id, title: b.range }))}
            />
          </div>

          <aside aria-label="Your estimate" className="on-ink rounded-[28px] bg-brand p-6 text-white sm:p-8 lg:sticky lg:top-24">
            <div aria-live="polite">
              <p>{type.title}</p>
              <p className="mt-2 text-[2rem] font-extrabold leading-tight tracking-tight">{type.baseRange}</p>
              <p className="mt-2 text-sky">Typical starting range. Bigger versions cost more.</p>
              <dl className="mt-6 border-t-2 border-dashed border-white/40 pt-4">
                {[
                  ["Size", scale.title],
                  ["Timeline", timeline.title],
                  ["Your budget", budget.range],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 py-1.5">
                    <dt className="shrink-0 text-sky">{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-4 border-t-2 border-dashed border-white/40 pt-5 font-semibold">Always included</p>
            <ul className="mt-2 space-y-1.5">
              {TYPICAL_DELIVERABLES.map((item) => (
                <li key={item} className="flex gap-2.5 leading-snug">
                  <Check size={19} className="mt-0.5 shrink-0" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
            <Button variant="white" onClick={send} className="mt-7 w-full">
              Send this to us <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <p className="mt-3 text-center text-sky">We confirm the final price after a call.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
