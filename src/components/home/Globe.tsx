"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { LAND } from "@/lib/land";

const RAD = Math.PI / 180;
const DHAKA = { lat: 23.8, lon: 90.4 };
/** Places a line from Dhaka points to. They show reach, not clients. */
const PLACES = [[51.5, 0], [40.7, -74], [25.2, 55.3], [1.35, 103.8], [-33.9, 151.2], [35.7, 139.7], [52.5, 13.4], [43.7, -79.4], [3.1, 101.7], [24.7, 46.7], [-1.3, 36.8], [59.3, 18.1]];
const TILT = -2 * RAD;

const DOTS = LAND.flatMap(([lat, runs]) => {
  const parts = [...runs.matchAll(/(\d+)([ox])/g)].map((m) => ({ count: Number(m[1]), isLand: m[2] === "x" }));
  const total = parts.reduce((sum, p) => sum + p.count, 0);
  let at = 0;
  return parts.flatMap((p) => {
    const start = at;
    at += p.count;
    return p.isLand ? Array.from({ length: p.count }, (_, i) => [lat, -180 + (360 * (start + i)) / total]) : [];
  });
});

type Point = { x: number; y: number; z: number };
type Vector = [number, number, number];

const toVector = (lat: number, lon: number): Vector => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

function turn([x, y, z]: Vector, angle: number): Point {
  const x1 = x * Math.cos(angle) + z * Math.sin(angle);
  const z1 = z * Math.cos(angle) - x * Math.sin(angle);
  return { x: x1, y: y * Math.cos(TILT) - z1 * Math.sin(TILT), z: y * Math.sin(TILT) + z1 * Math.cos(TILT) };
}

const DOT_VECTORS = DOTS.map(([lat, lon]) => toVector(lat, lon));
const HOME = toVector(DHAKA.lat, DHAKA.lon);

/** Points along the great circle from Dhaka, lifted off the surface in the middle. */
const ARCS = PLACES.map(([lat, lon]) => {
  const end = toVector(lat, lon);
  const angle = Math.acos(HOME[0] * end[0] + HOME[1] * end[1] + HOME[2] * end[2]);
  return Array.from({ length: 41 }, (_, i): Vector => {
    const t = i / 40;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(t * Math.PI) * angle * 0.22;
    return [0, 1, 2].map((k) => (HOME[k] * a + end[k] * b) * lift) as Vector;
  });
});

const isVisible = (p: Point) => p.z > 0 || Math.hypot(p.x, p.y) > 1;

function draw(ctx: CanvasRenderingContext2D, width: number, angle: number, time: number) {
  const radius = width * 0.44;
  const cx = width / 2;
  const cy = radius * 1.12;
  const place = (p: Point) => [cx + p.x * radius, cy - p.y * radius] as const;

  ctx.strokeStyle = "#dfe4f3";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  const size = Math.max(1.1, width / 430);
  for (const vector of DOT_VECTORS) {
    const p = turn(vector, angle);
    if (p.z <= 0) continue;
    const [x, y] = place(p);
    ctx.globalAlpha = 0.25 + p.z * 0.75;
    ctx.fillStyle = "#1f57d1";
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  ARCS.forEach((arc, n) => {
    const points = arc.map((v) => turn(v, angle));
    ctx.strokeStyle = "#ef7d2d";
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    points.forEach((p, i) => {
      const [x, y] = place(p);
      if (i > 0 && isVisible(p) && isVisible(points[i - 1])) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
    ctx.stroke();
    const spark = points[Math.floor(((time / 3000 + n / ARCS.length) % 1) * points.length)];
    if (isVisible(spark)) {
      const [x, y] = place(spark);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#e2620c";
      ctx.beginPath();
      ctx.arc(x, y, size * 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  ctx.globalAlpha = 1;
  return { x: cx + turn(HOME, angle).x * radius, y: cy - turn(HOME, angle).y * radius, isFront: turn(HOME, angle).z > 0.05 };
}

/** A turning dotted globe. It swings around Dhaka so our mark stays in view. */
export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const clock = useRef(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;
    let isNear = false;

    const paint = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (el.width !== Math.round(width * ratio) || el.height !== Math.round(height * ratio)) {
        el.width = Math.round(width * ratio);
        el.height = Math.round(height * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const home = draw(ctx, width, -DHAKA.lon * RAD + Math.sin(clock.current / 9000) * 0.8, clock.current);
      if (mark.current) {
        mark.current.style.transform = `translate(${home.x}px, ${home.y}px) translate(-50%, -50%)`;
        mark.current.style.opacity = home.isFront ? "1" : "0";
      }
    };
    const loop = (now: number) => {
      clock.current += last ? Math.min(now - last, 60) : 0;
      last = now;
      paint();
      frame = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (isNear && isPlaying && !isStill) frame = requestAnimationFrame(loop);
      else paint();
    };
    const near = new IntersectionObserver(([entry]) => {
      isNear = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(paint);
    near.observe(el);
    resize.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      resize.disconnect();
    };
  }, [isPlaying]);

  return (
    <section aria-label="Where we work" className="site-container relative">
      <h2 className="section-title text-center">Based in Dhaka, working online anywhere</h2>
      <button type="button" onClick={() => setIsPlaying((p) => !p)} aria-label={isPlaying ? "Pause the globe" : "Play the globe"} className="absolute right-[clamp(20px,5.62vw,80px)] top-14 z-10 grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand-deep hover:bg-line motion-reduce:hidden">
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div aria-hidden="true" className="relative mx-auto mt-5 h-[260px] max-w-[860px] overflow-hidden [mask-image:linear-gradient(#000_72%,transparent)] sm:h-[420px] lg:h-[540px]">
        <canvas ref={canvas} className="h-full w-full" />
        <span ref={mark} className="globe-mark absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-[#ef7d2d] bg-white transition-opacity lg:h-[50px] lg:w-[50px]">
          <LogoMark className="h-6 w-6 lg:h-7 lg:w-7" />
        </span>
      </div>
    </section>
  );
}
