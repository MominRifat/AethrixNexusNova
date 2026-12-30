import { useEffect, useState } from "react";
import type { City } from "@/lib/globe";

const HOME_ZONE = "Asia/Dhaka";
const timeIn = (zone: string, now: Date) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(now);
const clockOf = (zone: string, now: Date) => new Date(now.toLocaleString("en-US", { timeZone: zone })).getTime();

function gap(zone: string, now: Date) {
  const hours = Math.round((clockOf(zone, now) - clockOf(HOME_ZONE, now)) / 900_000) / 4;
  if (hours === 0) return "Same time as Dhaka";
  return `${Math.abs(hours)} ${Math.abs(hours) === 1 ? "hour" : "hours"} ${hours > 0 ? "ahead of" : "behind"} Dhaka`;
}

/** The time in a city and in Dhaka. Filled in only in the browser, where the clock is. */
export function CityTimes({ city }: { city: City }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 15_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  return (
    <>
      <p className="flex items-baseline justify-between gap-6 text-[17px] font-semibold text-ink">
        {city.name}
        <span className="tabular-nums">{now ? timeIn(city.zone, now) : "--:--"}</span>
      </p>
      <p className="mt-0.5 text-[15px]">{now ? gap(city.zone, now) : "\u00a0"}</p>
      <p className="mt-3 flex items-baseline justify-between gap-6 border-t border-line pt-2.5 text-[15px] font-semibold text-cart">
        Dhaka
        <span className="tabular-nums">{now ? timeIn(HOME_ZONE, now) : "--:--"}</span>
      </p>
    </>
  );
}
