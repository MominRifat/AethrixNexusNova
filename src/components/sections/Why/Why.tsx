import { cn } from "@/lib/utils";

const REASONS = [
  {
    title: "You talk to the builders",
    text: "Three co-founders run every project. No middlemen, no passing messages along.",
    tile: "on-ink bg-brand text-white lg:col-span-7",
    soft: "text-sky",
  },
  {
    title: "The code is yours",
    text: "Design, source code and accounts are handed over when we finish.",
    tile: "bg-mint lg:col-span-5",
    soft: "text-ink",
  },
  {
    title: "Prices before promises",
    text: "You see a range on this page and a written price before any work starts.",
    tile: "bg-mist lg:col-span-5",
    soft: "text-ink-2",
  },
  {
    title: "Made for Bangladesh",
    text: "bKash, Nagad and SSLCommerz payments, taka pricing, and screens in Bangla or English.",
    tile: "on-ink bg-ink text-white lg:col-span-7",
    soft: "text-sky",
  },
];

export function Why() {
  return (
    <section id="why" className="pb-[clamp(72px,9vw,128px)]">
      <div className="site-container">
        <h2 className="section-title reveal max-w-3xl">Why businesses choose us.</h2>
        <ul className="mt-12 grid gap-5 lg:grid-cols-12">
          {REASONS.map((r) => (
            <li key={r.title} className={cn("reveal flex min-h-60 flex-col justify-end rounded-[28px] p-7 sm:p-9", r.tile)}>
              <h3 className="text-[clamp(1.7rem,2.6vw,2.4rem)]">{r.title}</h3>
              <p className={cn("mt-2 max-w-md text-[1.1rem]", r.soft)}>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
