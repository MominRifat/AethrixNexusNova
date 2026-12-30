import type { Metadata } from "next";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main-content" className="site-container grid min-h-[70dvh] place-items-center py-16 text-center">
      <div>
        <Logo />
        <h1 className="display mt-10">This page isn&apos;t here</h1>
        <p className="mt-3 text-lg">The link may be old, or the item may have been removed.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/products">Browse products</ButtonLink>
          <ButtonLink href="/" variant="line">
            Go to the home page
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
