"use client";

import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { generateMockArchitecture } from "@/lib/architect/mockProvider";
import type { ArchitectureResponse } from "@/lib/architect/types";
import { PlanResult } from "./PlanResult";

const EXAMPLES = [
  "Online clothing store with bKash checkout and order tracking",
  "Clinic app for appointments, records and reminders",
  "Field sensors that watch crops without internet",
];
const MAX_LENGTH = 600;

export function Planner() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ArchitectureResponse | null>(null);

  const generate = async (text: string) => {
    const query = text.trim();
    if (!query || isLoading) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query }),
      });
      if (res.status === 429) {
        setError("That was a few plans in a row. Wait a minute, then try again.");
        return;
      }
      if (!res.ok) throw new Error("Planner request failed");
      setResult((await res.json()) as ArchitectureResponse);
    } catch {
      // Offline or server trouble: the built-in sample planner still works.
      setResult({ plan: await generateMockArchitecture(query), provider: "demo" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="lab" className="on-ink section-y bg-ink text-white">
      <div className="site-container">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <h2 className="section-title reveal">Describe your idea. Get a first plan.</h2>
            <p className="mt-5 max-w-md text-sky">
              Our planner suggests the parts, tools and timeline your project might need. Use it to prepare for a call,
              or just to see what is involved.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              generate(prompt);
            }}
          >
            <label htmlFor="planner-idea" className="font-semibold">
              What do you want to build?
            </label>
            <textarea
              id="planner-idea"
              rows={4}
              maxLength={MAX_LENGTH}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A website where customers can…"
              className="field mt-2 resize-none"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Button type="submit" variant="white" disabled={isLoading || !prompt.trim()}>
                <Sparkles size={18} aria-hidden="true" />
                {isLoading ? "Planning…" : "Make a plan"}
              </Button>
              <span className="tabular-nums text-sky">
                {prompt.length}/{MAX_LENGTH}
              </span>
            </div>
            {error && (
              <p role="alert" className="mt-4 font-medium text-mint">
                {error}
              </p>
            )}
            <p className="mt-8 text-sky">Or start from an example:</p>
            <ul className="mt-1">
              {EXAMPLES.map((example) => (
                <li key={example} className="border-b border-white/20">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => {
                      setPrompt(example);
                      generate(example);
                    }}
                    className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-mint"
                  >
                    {example}
                    <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </form>
        </div>

        <div aria-live="polite" aria-busy={isLoading}>
          {result && <PlanResult plan={result.plan} isLive={result.provider === "live"} />}
        </div>
      </div>
    </section>
  );
}
