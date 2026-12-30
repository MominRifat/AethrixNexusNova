"use client";

import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site-config";

/** Sits above the site layout, so it also shows when the header or footer can't load. */
export default function AppError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main id="main-content" role="alert" className="site-container grid min-h-[80dvh] place-items-center py-16 text-center">
      <div>
        <h1 className="display">This page didn&apos;t load</h1>
        <p className="mx-auto mt-3 max-w-lg text-lg">
          Something went wrong on our side. Try again, or write to{" "}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-semibold text-brand hover:underline">
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
        <Button onClick={() => retry()} className="mt-7">
          Try again
        </Button>
      </div>
    </main>
  );
}
