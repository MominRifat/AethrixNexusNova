import Image from "next/image";
import { getLogos } from "@/lib/store";
import type { Logo } from "@/lib/store-types";

/** Logos that keep moving. Pauses under the mouse. */
function Row({ logos, isReverse }: { logos: Logo[]; isReverse?: boolean }) {
  // Half of the row must be wider than any screen, so short lists repeat more often.
  const copies = 2 * Math.max(1, Math.ceil(16 / logos.length));
  return (
    <div style={{ animationDirection: isReverse ? "reverse" : undefined, animationDuration: `${(copies / 2) * logos.length * 5.5}s` }} className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:justify-center motion-reduce:[&>ul:not(:first-child)]:hidden motion-reduce:[&>ul]:flex-wrap motion-reduce:[&>ul]:justify-center">
      {Array.from({ length: copies }, (_, copy) => (
        <ul key={copy} aria-hidden={copy > 0 || isReverse || undefined} className="flex shrink-0">
          {logos.map((logo) => (
            <li key={logo.id} className="mr-3 flex h-[84px] w-[150px] flex-col items-center justify-center gap-2.5 text-[15px] font-semibold text-ink lg:h-[116px] lg:w-[232px] lg:flex-row lg:gap-3.5 lg:text-lg">
              <Image src={logo.image} alt="" width={120} height={52} unoptimized style={{ width: "auto" }} className="h-10 max-w-[120px] object-contain lg:h-[52px]" />
              {logo.name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export async function LogoStrip() {
  const logos = await getLogos();
  if (logos.length === 0) return null;
  return (
    <section aria-label="What we build with">
      <h2 className="text-center text-[17px] font-medium leading-6 tracking-normal">What we build with</h2>
      <div className="mt-8 overflow-hidden">
        <Row logos={logos} />
        {logos.length > 3 && <Row logos={[...logos.slice(Math.ceil(logos.length / 2)), ...logos.slice(0, Math.ceil(logos.length / 2))]} isReverse />}
      </div>
    </section>
  );
}
