import { scrollToId } from "./scroll";

const EVENT_NAME = "aethrix:estimate_type";

/** Opens the estimator with a project type already selected. */
export function startEstimate(typeId: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT_NAME, { detail: typeId }));
  scrollToId("estimator");
}

export function subscribeEstimateType(callback: (typeId: string) => void): () => void {
  const handler = (e: Event) => callback((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
}
