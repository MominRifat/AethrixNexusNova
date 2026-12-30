"use client";

import { useSyncExternalStore } from "react";

export interface CartItem {
  slug: string;
  /** One chosen label per product option, in order. */
  choices: string[];
}

const KEY = "ann-cart";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let raw: string | null = null;
let items = EMPTY;

function read(): CartItem[] {
  let next: string | null = null;
  try {
    next = localStorage.getItem(KEY);
  } catch {
    return items;
  }
  if (next !== raw) {
    raw = next;
    try {
      const value: unknown = JSON.parse(next ?? "[]");
      items = Array.isArray(value) ? value.filter((i): i is CartItem => typeof i?.slug === "string" && Array.isArray(i?.choices)) : EMPTY;
    } catch {
      items = EMPTY;
    }
  }
  return items;
}

function write(next: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    items = next; // Private browsing: keep the cart for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);
/** Adding a product again replaces its earlier choices. */
export const addToCart = (item: CartItem) => write([...read().filter((i) => i.slug !== item.slug), item]);
export const removeFromCart = (slug: string) => write(read().filter((i) => i.slug !== slug));
export const clearCart = () => write([]);
