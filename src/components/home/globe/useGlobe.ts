import { useCallback, useEffect, useRef, useState } from "react";
import { CITIES, clamp, isDhakaEast, limitLat, shortest, stageOf, viewOf, type View } from "@/lib/globe";
import { drawGlobe } from "./draw";

const FLIGHT = 1700;
/** How long the globe rests on a city, and how long it waits after being turned by hand. */
const REST = 4200;
const AFTER_HAND = 5000;
/** A press that moves less than this is a tap. */
const TAP = 6;
const GAP = 26;
/** The fastest it may keep spinning after a flick, in radians per millisecond. */
const MAX_SPIN = 0.0024;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Turns the globe: by itself from city to city, and by hand with some spin left over. */
export function useGlobe() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [chosen, setChosen] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const playing = useRef(true);
  const flyTo = useRef<(index: number) => void>(() => {});

  const toggle = useCallback(() => {
    playing.current = !playing.current;
    setIsPlaying(playing.current);
  }, []);
  const step = useCallback((by: number) => flyTo.current(by), []);

  useEffect(() => {
    const box = stage.current;
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!box || !el || !ctx) return;

    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = stageOf(box.clientWidth, box.clientHeight);
    let city = 0;
    const view: View = viewOf(CITIES[city], size.isCompact);
    const spin: View = { lon: 0, lat: 0 };
    let flight: { from: View; by: View; start: number } | null = null;
    let hand: { id: number; x: number; y: number; at: number; moved: number } | null = null;
    let nextAt = performance.now() + REST;
    let clock = 0;
    let last = 0;
    let frame = 0;
    let isDirty = true;
    let spots: ReturnType<typeof drawGlobe>["cities"] = [];

    const fly = (index: number) => {
      city = (index + CITIES.length) % CITIES.length;
      setChosen(city);
      const to = viewOf(CITIES[city], size.isCompact);
      spin.lon = spin.lat = 0;
      nextAt = performance.now() + FLIGHT + REST;
      if (isStill) Object.assign(view, to);
      else flight = { from: { ...view }, by: { lon: shortest(to.lon - view.lon), lat: to.lat - view.lat }, start: performance.now() };
      isDirty = true;
    };
    flyTo.current = (by) => fly(city + by);

    const paint = () => {
      const { home, cities } = drawGlobe(ctx, size, view, clock, city);
      spots = cities;
      if (mark.current) {
        mark.current.style.translate = `calc(${home.x}px - 50%) calc(${home.y}px - 50%)`;
        mark.current.style.opacity = home.isFront ? "1" : "0";
      }
      if (!card.current) return;
      const { offsetWidth: w, offsetHeight: h } = card.current;
      const at = cities[city];
      const isShown = !flight && (size.isCompact || (at.isFront && at.y < size.height * 0.86));
      card.current.style.opacity = isShown ? "1" : "0";
      card.current.style.scale = isShown ? "1" : "0.94";
      if (size.isCompact) {
        card.current.style.translate = `${(size.width - w) / 2}px ${size.height - h - 22}px`;
      } else if (isShown) {
        const x = isDhakaEast(CITIES[city]) ? at.x - w - GAP : at.x + GAP;
        card.current.style.translate = `${Math.min(size.width - w, Math.max(0, x))}px ${Math.max(0, at.y - h / 2)}px`;
      }
    };

    const loop = (now: number) => {
      const passed = last ? Math.min(now - last, 60) : 0;
      last = now;
      const isTouring = playing.current && !isStill;
      if (isTouring) clock += passed;
      if (flight) {
        const t = Math.min(1, Math.max(0, (now - flight.start) / FLIGHT));
        view.lon = flight.from.lon + flight.by.lon * ease(t);
        view.lat = flight.from.lat + flight.by.lat * ease(t);
        if (t === 1) flight = null;
        isDirty = true;
      } else if (!hand && Math.hypot(spin.lon, spin.lat) > 0.00002) {
        view.lon += spin.lon * passed;
        view.lat = limitLat(view.lat + spin.lat * passed);
        const slow = 0.997 ** passed;
        spin.lon *= slow;
        spin.lat *= slow;
        isDirty = true;
      } else if (isTouring && !hand && now > nextAt) {
        fly(city + 1);
      }
      if (isTouring || isDirty) paint();
      isDirty = false;
      frame = requestAnimationFrame(loop);
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      box.setPointerCapture(e.pointerId);
      hand = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp, moved: 0 };
      flight = null;
      spin.lon = spin.lat = 0;
    };
    const move = (e: PointerEvent) => {
      if (hand?.id !== e.pointerId) return;
      const lon = -(e.clientX - hand.x) / size.radius;
      const lat = (e.clientY - hand.y) / size.radius;
      const passed = Math.max(1, e.timeStamp - hand.at);
      view.lon += lon;
      view.lat = limitLat(view.lat + lat);
      if (!isStill) {
        spin.lon = clamp(spin.lon * 0.4 + (lon / passed) * 0.6, -MAX_SPIN, MAX_SPIN);
        spin.lat = clamp(spin.lat * 0.4 + (lat / passed) * 0.6, -MAX_SPIN / 2, MAX_SPIN / 2);
      }
      hand = { id: hand.id, x: e.clientX, y: e.clientY, at: e.timeStamp, moved: hand.moved + Math.hypot(e.clientX - hand.x, e.clientY - hand.y) };
      isDirty = true;
    };
    const up = (e: PointerEvent) => {
      if (hand?.id !== e.pointerId) return;
      const { moved, at } = hand;
      hand = null;
      nextAt = performance.now() + AFTER_HAND;
      isDirty = true;
      // Held still before letting go: it stays where it was put.
      if (e.type === "pointercancel" || e.timeStamp - at > 90) spin.lon = spin.lat = 0;
      if (e.type !== "pointerup" || moved > TAP) return;
      const edge = box.getBoundingClientRect();
      const near = spots
        .map((s, index) => ({ index, isFront: s.isFront, far: Math.hypot(s.x - (e.clientX - edge.left), s.y - (e.clientY - edge.top)) }))
        .filter((s) => s.isFront && s.far < 28)
        .sort((a, b) => a.far - b.far)[0];
      if (near) fly(near.index);
    };
    const resized = () => {
      const wasCompact = size.isCompact;
      // The box has no size for a moment while the page is leaving.
      if (!box.clientWidth || !box.clientHeight) return;
      size = stageOf(box.clientWidth, box.clientHeight);
      const ratio = Math.min(window.devicePixelRatio, 2);
      el.width = Math.round(size.width * ratio);
      el.height = Math.round(size.height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (wasCompact !== size.isCompact) Object.assign(view, viewOf(CITIES[city], size.isCompact));
      paint();
    };

    resized();
    const near = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      nextAt = Math.max(nextAt, performance.now() + REST / 2);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    const resize = new ResizeObserver(resized);
    near.observe(box);
    resize.observe(box);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      resize.disconnect();
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
    };
  }, []);

  return { stage, canvas, mark, card, city: CITIES[chosen], isPlaying, toggle, step };
}
