import { scrollToId } from "./scroll";

/** Lets the planner and the estimator hand their result to the contact form. */
export interface ContactPrefillData {
  scopeText: string;
  budgetBand?: string;
  source: "lab" | "estimator";
}

const EVENT_NAME = "aethrix:contact_prefill";

export function prefillContactForm(data: ContactPrefillData) {
  window.dispatchEvent(new CustomEvent<ContactPrefillData>(EVENT_NAME, { detail: data }));
  scrollToId("contact");
}

export function subscribeContactPrefill(callback: (data: ContactPrefillData) => void): () => void {
  const handler = (e: Event) => callback((e as CustomEvent<ContactPrefillData>).detail);
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
}
