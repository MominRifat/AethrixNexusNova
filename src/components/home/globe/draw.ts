import { ARCS, CITY_DOTS, CITY_VECTORS, DOTS, GRID, HOME, turner, type Point, type Stage, type View } from "@/lib/globe";

const BLUE = "#1f57d1";
const ORANGE = "#e2620c";
const SHADES = 6;
/** How many of an arc's points the moving light covers. */
const TAIL = 9;
const isVisible = (p: Point) => p.z > 0 || Math.hypot(p.x, p.y) > 1;

/** Paints one frame and returns where Dhaka and each city ended up. */
export function drawGlobe(ctx: CanvasRenderingContext2D, stage: Stage, view: View, time: number, chosen: number) {
  const { width, height, radius, cx, cy } = stage;
  const turn = turner(view);
  const place = (p: Point) => ({ x: cx + p.x * radius, y: cy - p.y * radius, isFront: p.z > 0.05 });
  const line = (points: Point[], test: (p: Point) => boolean) => {
    ctx.beginPath();
    points.forEach((p, i) => {
      const { x, y } = place(p);
      if (i > 0 && test(p) && test(points[i - 1])) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
    ctx.stroke();
  };
  const spot = (p: Point, size: number) => {
    const { x, y } = place(p);
    ctx.moveTo(x + size, y);
    ctx.arc(x, y, size, 0, Math.PI * 2);
  };

  ctx.clearRect(0, 0, width, height);
  ctx.globalAlpha = 1;

  const glow = ctx.createRadialGradient(cx, cy, radius * 0.96, cx, cy, radius * 1.16);
  glow.addColorStop(0, "rgb(31 87 209 / 0.16)");
  glow.addColorStop(1, "rgb(31 87 209 / 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  const ball = ctx.createRadialGradient(cx - radius * 0.35, cy - radius * 0.45, radius * 0.1, cx, cy, radius);
  ball.addColorStop(0, "#ffffff");
  ball.addColorStop(0.7, "#f5f8ff");
  ball.addColorStop(1, "#dfe8fd");
  ctx.fillStyle = ball;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#cfdaf5";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.globalAlpha = 0.6;
  for (const path of GRID) line(path.map(turn), (p) => p.z > 0);

  // Dots are grouped by shade so each frame needs only a few fills.
  const size = Math.max(1, radius / 235);
  const near = CITY_DOTS[chosen];
  const groups: Point[][] = Array.from({ length: SHADES }, () => []);
  const lit: Point[] = [];
  DOTS.forEach((vector, i) => {
    const p = turn(vector);
    if (p.z <= 0) return;
    if (near?.has(i)) lit.push(p);
    else groups[Math.min(SHADES - 1, Math.floor(p.z * SHADES))].push(p);
  });
  ctx.fillStyle = BLUE;
  groups.forEach((points, shade) => {
    ctx.globalAlpha = 0.28 + (0.72 * shade) / (SHADES - 1);
    ctx.beginPath();
    for (const p of points) spot(p, size * (0.75 + (0.35 * shade) / (SHADES - 1)));
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  ctx.fillStyle = ORANGE;
  ctx.beginPath();
  for (const p of lit) spot(p, size * 1.35);
  ctx.fill();

  ctx.strokeStyle = "#ef7d2d";
  ctx.lineCap = "round";
  ARCS.forEach((arc, n) => {
    const points = arc.map(turn);
    const isChosen = n === chosen;
    ctx.globalAlpha = isChosen ? 0.95 : 0.4;
    ctx.lineWidth = isChosen ? 1.8 : 1;
    line(points, isVisible);
    const head = Math.floor(((time / 3400 + n / ARCS.length) % 1) * (points.length + TAIL));
    ctx.globalAlpha = 1;
    ctx.lineWidth = isChosen ? 3.4 : 2.4;
    line(points.slice(Math.max(0, head - TAIL), head), isVisible);
  });

  const cities = CITY_VECTORS.map((v) => ({ point: turn(v), ...place(turn(v)) }));
  cities.forEach(({ point, isFront }, n) => {
    if (!isFront) return;
    const dot = size * (n === chosen ? 3.6 : 2.5);
    for (const [color, r] of [["#ffffff", dot + 2], [n === chosen ? ORANGE : BLUE, dot]] as const) {
      ctx.fillStyle = color;
      ctx.beginPath();
      spot(point, r);
      ctx.fill();
    }
  });
  return { home: place(turn(HOME)), cities };
}
