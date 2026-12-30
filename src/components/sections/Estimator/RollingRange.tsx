"use client";

import { useEffect, useRef, useState } from "react";

const numbers = (text: string) => (text.match(/[\d,]+/g) ?? []).map((n) => Number(n.replace(/,/g, "")));

/** A price range whose figures count to their new values. Screen readers get only the final text. */
export function RollingRange({ range }: { range: string }) {
  const [shown, setShown] = useState(() => numbers(range));
  const from = useRef(shown);

  useEffect(() => {
    const start = from.current;
    const goal = numbers(range);
    const time = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 550;
    const began = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, Math.max(0, (now - began) / time));
      const eased = 1 - (1 - t) ** 3;
      from.current = goal.map((n, i) => (t === 1 ? n : Math.round(((start[i] ?? n) + (n - (start[i] ?? n)) * eased) / 100) * 100));
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [range]);

  let i = 0;
  return (
    <>
      <span className="sr-only">{range}</span>
      <span aria-hidden="true" className="tabular-nums">
        {range.replace(/[\d,]+/g, () => (shown[i++] ?? 0).toLocaleString("en-US"))}
      </span>
    </>
  );
}
