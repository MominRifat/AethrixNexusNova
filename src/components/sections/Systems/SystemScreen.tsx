import type { ManagementSystem } from "@/lib/systems";
import { cn } from "@/lib/utils";

/** A preview screen filled with sample data. Mounts fresh per system so it animates in. */
export function SystemScreen({ system }: { system: ManagementSystem }) {
  const max = Math.max(...system.chart);
  return (
    <div className="overflow-hidden rounded-[28px] bg-paper shadow-[0_30px_60px_-30px_rgb(11_20_55/0.35)]">
      <div className="flex items-center justify-between bg-ink px-5 py-3.5 text-white">
        <span className="font-bold">{system.name}</span>
        <span className="text-[0.95rem] text-sky">Sample data</span>
      </div>
      <div className="grid sm:grid-cols-[150px_1fr]">
        <ul className="hidden border-r border-line p-3 sm:block">
          {system.modules.map((m, i) => (
            <li
              key={m}
              className={cn("rounded-xl px-3.5 py-2.5 font-semibold", i === 0 ? "bg-brand-soft text-brand-deep" : "text-ink-2")}
            >
              {m}
            </li>
          ))}
        </ul>
        <div className="p-4 sm:p-6">
          <dl className="grid grid-cols-3 gap-2 sm:gap-3">
            {system.stats.map((s, i) => (
              <div
                key={s.label}
                className="flex animate-rise flex-col justify-between rounded-2xl bg-mist p-3 sm:p-4"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <dt className="text-[0.9rem] leading-tight text-ink-2">{s.label}</dt>
                <dd className="mt-1.5 text-[clamp(1rem,2vw,1.6rem)] font-extrabold leading-tight tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 font-bold">{system.chartLabel}</p>
          <div aria-hidden="true" className="mt-3 flex h-28 items-end gap-2 sm:gap-3">
            {system.chart.map((v, i) => (
              <span
                key={i}
                className={cn("flex-1 origin-bottom animate-grow rounded-lg", v === max ? "bg-brand" : "bg-[#b6c4ff]")}
                style={{ height: `${(v / max) * 100}%`, animationDelay: `${120 + i * 60}ms` }}
              />
            ))}
          </div>

          <ul className="mt-5 border-t border-line">
            {system.rows.map((row, i) => (
              <li
                key={row.name}
                className="flex animate-rise items-center justify-between gap-4 border-b border-line py-3 last:border-0 last:pb-0"
                style={{ animationDelay: `${260 + i * 80}ms` }}
              >
                <span className="min-w-0">
                  <span className="block font-bold leading-tight">{row.name}</span>
                  <span className="text-[0.95rem] text-ink-2">{row.detail}</span>
                </span>
                <span className="shrink-0 rounded-full bg-brand-soft px-3 py-1 text-[0.92rem] font-bold text-brand-deep">
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
