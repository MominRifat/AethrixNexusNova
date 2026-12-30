/** Scrolls to a section through Lenis when it is running, natively otherwise. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenisInstance) window.__lenisInstance.scrollTo(el);
  else el.scrollIntoView();
}
