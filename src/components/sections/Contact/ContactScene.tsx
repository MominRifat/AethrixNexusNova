import Image from "next/image";

/** The blue half of the contact panel: the greeting above a 3D scene. */
export function ContactScene({ level: Heading }: { level: "h1" | "h2" }) {
  return (
    <div className="on-ink relative isolate flex flex-col overflow-hidden rounded-[26px] bg-[#2a6bd9] text-white sm:max-xl:flex-row sm:max-xl:items-center sm:max-xl:justify-between xl:min-h-full">
      <div className="px-6 pt-7 sm:px-9 sm:pt-9 sm:max-xl:py-9">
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
      <div className="relative aspect-[1280/1080] w-full [mask-image:linear-gradient(transparent,black_7%)] max-sm:aspect-[1280/980] sm:max-xl:w-[min(52%,440px)] sm:max-xl:shrink-0 sm:max-xl:[mask-image:linear-gradient(90deg,transparent,black_14%)] xl:mt-auto">
        <Image src="/showcase/contact-tall.webp" alt="" fill priority sizes="(min-width: 1280px) 46vw, (min-width: 640px) 440px, 100vw" className="animate-fade object-cover object-bottom" />
      </div>
    </div>
  );
}
