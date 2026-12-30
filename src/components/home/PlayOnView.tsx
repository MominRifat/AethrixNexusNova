"use client";

import { useEffect } from "react";

/** Starts the animations of a [data-play] section when it comes into view, and rests its loops when it leaves. */
export function PlayOnView() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, intersectionRatio, intersectionRect } of entries) {
          if (intersectionRatio >= 0.25 || intersectionRect.height > window.innerHeight * 0.4) target.setAttribute("data-on", "");
          target.toggleAttribute("data-off", !isIntersecting);
        }
      },
      { threshold: [0, 0.1, 0.25, 0.4] }
    );
    document.querySelectorAll("[data-play]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
