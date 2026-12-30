const RISE: Keyframe[] = [
  { opacity: 0, transform: "translateY(60px) scale(0.95)" },
  { opacity: 1, transform: "none" },
];

/**
 * Cards below the screen wait unseen, then rise into place one after another as they scroll in.
 * With `together`, the whole row starts when the row arrives: for rows that also scroll sideways.
 */
export function riseOnView(list: HTMLElement, { together = false } = {}): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const waiting = new Set<HTMLElement>();
  const cards = () => Array.from(list.children) as HTMLElement[];

  const show = (card: HTMLElement, order: number) => {
    if (!waiting.delete(card)) return;
    card.style.opacity = "";
    card.animate(RISE, { duration: 750, delay: order * 110, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)", fill: "backwards" });
  };

  // Only cards still below the screen wait, so nothing already in view flickers.
  for (const card of cards()) {
    if ((together ? list : card).getBoundingClientRect().top < window.innerHeight) continue;
    waiting.add(card);
    card.style.opacity = "0";
  }
  if (waiting.size === 0) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      const arrived = entries.filter((e) => e.isIntersecting);
      for (const { target } of arrived) observer.unobserve(target);
      if (together && arrived.length > 0) cards().forEach((card, i) => show(card, Math.min(i, 4)));
      else arrived.forEach(({ target }, i) => show(target as HTMLElement, i % 4));
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  for (const target of together ? [list] : waiting) observer.observe(target);

  return () => {
    observer.disconnect();
    for (const card of waiting) card.style.opacity = "";
  };
}
