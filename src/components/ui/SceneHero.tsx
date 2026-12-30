"use client";

import { useRef } from "react";
import Image from "next/image";

interface SceneHeroProps {
  id: string;
  title: string;
  text: string;
  /** Names of the pictures in public/showcase, for wide and small screens. */
  wide: string;
  tall: string;
  /** The buttons. */
  children: React.ReactNode;
}

/** A page heading on a blue 3D scene that moves a little with the mouse. Smaller screens get the scene below the text. */
export function SceneHero({ id, title, text, wide, tall, children }: SceneHeroProps) {
  const scene = useRef<HTMLDivElement>(null);

  const follow = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !scene.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    scene.current.style.transform = `translate(${(-x * 28).toFixed(1)}px, ${(-y * 16).toFixed(1)}px)`;
  };
  const rest = () => {
    if (scene.current) scene.current.style.transform = "";
  };

  return (
    <section aria-labelledby={id} className="px-2.5 pt-5 lg:px-4">
      <div onPointerMove={follow} onPointerLeave={rest} className="on-ink relative isolate mx-auto max-w-[1440px] overflow-hidden rounded-[28px] bg-[#2a6bd9] text-white lg:flex lg:min-h-[520px] lg:items-center">
        <div ref={scene} className="absolute -inset-4 -z-10 transition-transform duration-500 ease-out motion-reduce:transform-none! max-lg:hidden">
          <Image src={`/showcase/${wide}.webp`} alt="" fill priority sizes="(min-width: 1024px) 1470px, 1px" className="animate-fade object-cover object-[78%_60%]" />
        </div>
        <div className="px-6 pt-8 sm:px-10 sm:pt-11 lg:w-[43%] lg:py-14 lg:pl-12 lg:pr-0 xl:pl-16">
          <h1 id={id} className="display animate-rise text-white">
            {title}
          </h1>
          <p className="mt-4 max-w-md animate-rise text-lg [animation-delay:90ms]">{text}</p>
          <div className="mt-7 flex animate-rise flex-wrap gap-3 [animation-delay:180ms]">{children}</div>
        </div>
        <div className="relative mt-2 aspect-[1200/860] w-full [mask-image:linear-gradient(transparent,black_9%)] sm:mx-auto sm:max-w-[640px] lg:hidden">
          <Image src={`/showcase/${tall}.webp`} alt="" fill priority sizes="(min-width: 1024px) 1px, 100vw" className="animate-fade object-cover object-bottom" />
        </div>
      </div>
    </section>
  );
}
