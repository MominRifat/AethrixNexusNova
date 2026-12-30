"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const GIVE_UP_MS = 10_000;

/** True when a click on this link opens another page of this site in the same tab. */
function opensPage(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if ((link.target && link.target !== "_self") || link.hasAttribute("download") || link.origin !== location.origin) return false;
  return link.pathname + link.search !== location.pathname + location.search;
}

/** A thin line at the top that answers a click at once, until the next page is there. */
export function PageProgress() {
  const here = `${usePathname()}?${useSearchParams()}`;
  const [seen, setSeen] = useState(here);
  const [isLoading, setIsLoading] = useState(false);

  if (seen !== here) {
    setSeen(here);
    setIsLoading(false);
  }

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (opensPage(event)) setIsLoading(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => setIsLoading(false), GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, [isLoading]);

  return isLoading ? <div aria-hidden="true" className="page-progress" /> : null;
}
