import Image from "next/image";

/** The greeting on the blue panel. On wide screens the 3D scene fills the whole panel behind the form too. */
export function ContactScene({ level: Heading }: { level: "h1" | "h2" }) {
  return (
    <div className="on-ink flex flex-col sm:max-xl:flex-row sm:max-xl:items-center sm:max-xl:justify-between">
      <Image src="/showcase/contact-wide.webp" alt="" fill sizes="(min-width: 1280px) 1440px, 1px" className="-z-10 hidden animate-fade object-cover object-[0%_100%] xl:block" />
      <div className="px-6 pt-7 sm:px-9 sm:pt-9 sm:max-xl:py-9 xl:px-12 xl:pt-12">
        <Heading className="animate-rise text-white">
          <span className="sr-only">Contact us: </span>
          <span lang="bn" className="display block leading-[1.25] text-white">
            চলুন, কথা বলি।
          </span>
        </Heading>
        <p className="mt-2 max-w-[380px] animate-rise text-[1.1rem] [animation-delay:90ms]">
          Write in Bangla or English. A few lines are enough, and we reply within 24 hours.
        </p>
      </div>
      <div className="relative aspect-[1280/980] w-full [mask-image:linear-gradient(transparent,black_7%)] sm:aspect-[1280/1080] sm:w-[min(52%,440px)] sm:shrink-0 sm:[mask-image:linear-gradient(90deg,transparent,black_14%)] xl:hidden">
        <Image src="/showcase/contact-tall.webp" alt="" fill sizes="(min-width: 640px) 440px, 100vw" className="animate-fade object-cover object-bottom" />
      </div>
    </div>
  );
}
