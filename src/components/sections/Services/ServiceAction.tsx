"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { startEstimate } from "@/lib/estimate-type";
import { scrollToId } from "@/lib/scroll";

/** Opens the prices with this service picked, or the contact form when it has no fixed range. */
export function ServiceAction({ title, estimate }: { title: string; estimate: string }) {
  return (
    <Button variant="soft" onClick={() => (estimate ? startEstimate(estimate) : scrollToId("contact"))} aria-label={`${title}: ${estimate ? "see the price" : "ask us"}`}>
      {estimate ? "See the price" : "Ask us"} <ArrowRight size={17} aria-hidden="true" />
    </Button>
  );
}
