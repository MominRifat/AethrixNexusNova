"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import Link from "next/link";

/** Floating corner actions: back to top, plus chat, which opens WhatsApp once the admin has added a number. */
export function ScrollToTop({ whatsapp }: { whatsapp: string | null }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    if (window.__lenisInstance) window.__lenisInstance.scrollTo(0);
    else window.scrollTo({ top: 0 });
  };

  return (
    <div className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] right-4 z-30 flex flex-col items-end gap-3 xl:bottom-6 xl:right-6">
      {isVisible && (
        <button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          className="grid h-12 w-12 animate-rise place-items-center rounded-full bg-ink text-white transition-colors hover:bg-ink-raised"
        >
          <ArrowUp size={20} />
        </button>
      )}
      <Link
        href={whatsapp ?? "/contact"}
        target={whatsapp ? "_blank" : undefined}
        rel={whatsapp ? "noopener noreferrer" : undefined}
        className="inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-brand xl:w-auto xl:px-5 font-semibold text-white shadow-[0_8px_24px_rgb(11_29_75/0.22)] transition-colors hover:bg-brand-deep"
      >
        <MessageCircle size={20} aria-hidden="true" /> <span className="max-xl:sr-only">Chat</span>
      </Link>
    </div>
  );
}
