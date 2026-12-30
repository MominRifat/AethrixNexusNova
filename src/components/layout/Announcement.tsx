"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const KEY = "ann-bar-closed";
const EVENT = "ann-bar";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

function closedMessage() {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Closing it hides that message for the visit; a new message shows again. */
export function Announcement({ message, label, href }: { message: string; label: string; href: string }) {
  const closed = useSyncExternalStore(subscribe, closedMessage, () => null);
  if (!message || closed === message) return null;
  return (
    <div role="region" aria-label="Announcement" className="on-ink relative flex h-11 items-center gap-3 bg-ink pl-5 pr-14 text-sm font-semibold text-white xl:h-10 xl:justify-center xl:pl-14">
      <span className={label && href ? "hidden truncate sm:block" : "truncate"}>{message}</span>
      {label && href && (
        <Link href={href} className="shrink-0 underline underline-offset-4 hover:no-underline">
          {label}
        </Link>
      )}
      <button
        type="button"
        aria-label="Close announcement"
        onClick={() => {
          try {
            sessionStorage.setItem(KEY, message);
          } catch {}
          window.dispatchEvent(new Event(EVENT));
        }}
        className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg hover:bg-white/15"
      >
        <X size={17} />
      </button>
    </div>
  );
}
