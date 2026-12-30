import { LAND } from "./land";

export type Vector = [number, number, number];
export interface Point {
  x: number;
  y: number;
  z: number;
}
/** Where the globe faces, in radians. */
export interface View {
  lon: number;
  lat: number;
}
export interface Stage {
  width: number;
  height: number;
  radius: number;
  cx: number;
  cy: number;
  /** Narrow screens show the whole globe with the card under it. */
  isCompact: boolean;
}

const RAD = Math.PI / 180;
const DHAKA = { lat: 23.8, lon: 90.4 };
/** Room under the globe for the card on narrow screens. */
const CARD_ROOM = 164;

/** Cities the lines from Dhaka point to. They show reach and local time, not clients. */
export const CITIES = [
  { name: "London", zone: "Europe/London", lat: 51.5, lon: 0 },
  { name: "Dubai", zone: "Asia/Dubai", lat: 25.2, lon: 55.3 },
  { name: "New York", zone: "America/New_York", lat: 40.7, lon: -74 },
  { name: "Singapore", zone: "Asia/Singapore", lat: 1.35, lon: 103.8 },
  { name: "Berlin", zone: "Europe/Berlin", lat: 52.5, lon: 13.4 },
  { name: "Sydney", zone: "Australia/Sydney", lat: -33.9, lon: 151.2 },
  { name: "Toronto", zone: "America/Toronto", lat: 43.7, lon: -79.4 },
  { name: "Tokyo", zone: "Asia/Tokyo", lat: 35.7, lon: 139.7 },
  { name: "Riyadh", zone: "Asia/Riyadh", lat: 24.7, lon: 46.7 },
  { name: "Nairobi", zone: "Africa/Nairobi", lat: -1.3, lon: 36.8 },
];
export type City = (typeof CITIES)[number];

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const toVector = (lat: number, lon: number): Vector => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** The land map is stored as runs of land and sea along each line of latitude. */
const ROWS = LAND.map(([lat, runs]) => ({ lat, cells: [...runs.matchAll(/(\d+)([ox])/g)].flatMap((m) => Array<boolean>(Number(m[1])).fill(m[2] === "x")) }));
const SPACING = 1.65;

function isLand(lat: number, lon: number) {
  const row = ROWS.reduce((best, r) => (Math.abs(r.lat - lat) < Math.abs(best.lat - lat) ? r : best));
  if (Math.abs(row.lat - lat) > 1.5) return false;
  return row.cells[Math.round(((lon + 180) / 360) * row.cells.length) % row.cells.length];
}

/** Land dots at an even distance from each other, finer than the stored map. */
export const DOTS = Array.from({ length: Math.floor(170 / SPACING) }, (_, i) => 84 - i * SPACING).flatMap((lat) => {
  const count = Math.max(1, Math.round((360 * Math.cos(lat * RAD)) / SPACING));
  return Array.from({ length: count }, (_, i) => -180 + (360 * i) / count).filter((lon) => isLand(lat, lon)).map((lon) => toVector(lat, lon));
});

export const HOME = toVector(DHAKA.lat, DHAKA.lon);
export const CITY_VECTORS = CITIES.map((c) => toVector(c.lat, c.lon));
/** The dots around each city, coloured while it is the chosen one. */
export const CITY_DOTS = CITY_VECTORS.map((c) => new Set(DOTS.flatMap((d, i) => (dot(c, d) > Math.cos(6.5 * RAD) ? [i] : []))));

/** Points along the great circle from Dhaka, lifted off the surface in the middle. */
export const ARCS = CITY_VECTORS.map((end) => {
  const angle = Math.acos(dot(HOME, end));
  const height = Math.min(0.2, angle * 0.16);
  return Array.from({ length: 61 }, (_, i): Vector => {
    const t = i / 60;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(t * Math.PI) * height;
    return [(HOME[0] * a + end[0] * b) * lift, (HOME[1] * a + end[1] * b) * lift, (HOME[2] * a + end[2] * b) * lift];
  });
});

const steps = (from: number, to: number, by: number) => Array.from({ length: Math.round((to - from) / by) + 1 }, (_, i) => from + i * by);
export const GRID = [
  ...steps(-150, 180, 30).map((lon) => steps(-90, 90, 6).map((lat) => toVector(lat, lon))),
  ...steps(-60, 60, 30).map((lat) => steps(-180, 180, 6).map((lon) => toVector(lat, lon))),
];

/** Turns the globe so that the middle of the picture is the given view. */
export function turner(view: View) {
  const [sinLon, cosLon, sinLat, cosLat] = [Math.sin(view.lon), Math.cos(view.lon), Math.sin(view.lat), Math.cos(view.lat)];
  return ([x, y, z]: Vector): Point => {
    const depth = z * cosLon + x * sinLon;
    return { x: x * cosLon - z * sinLon, y: y * cosLat - depth * sinLat, z: y * sinLat + depth * cosLat };
  };
}

export function stageOf(width: number, height: number): Stage {
  const isCompact = width < 640;
  if (isCompact) {
    const room = height - CARD_ROOM;
    const radius = Math.min(width * 0.44, room / 2.36);
    return { width, height, radius, cx: width / 2, cy: room / 2 + 6, isCompact };
  }
  const radius = Math.min(width * 0.4, height * 0.7);
  return { width, height, radius, cx: width / 2, cy: radius * 1.2, isCompact };
}

/** A view with the city in sight, turned a little towards Dhaka so the line shows. */
export function viewOf(city: City, isCompact: boolean): View {
  const lean = clamp(shortest((DHAKA.lon - city.lon) * RAD) * 0.4, -32 * RAD, 32 * RAD);
  const lat = isCompact ? city.lat * 0.55 : clamp(city.lat - 20, -42, 34);
  return { lon: city.lon * RAD + lean, lat: lat * RAD };
}

/** The same turn, the short way round. */
export const shortest = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle));
export const limitLat = (lat: number) => clamp(lat, -45 * RAD, 60 * RAD);
/** Dhaka lies to the east of the city, so its line leaves to the right. */
export const isDhakaEast = (city: City) => shortest((DHAKA.lon - city.lon) * RAD) > 0;
