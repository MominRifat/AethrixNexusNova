import { RiseList } from "@/components/store/RiseList";
import { STEP_ART } from "./StepArt";

const STEPS = [
  { title: "Talk", text: "You explain the business and what isn't working. We ask until the scope is clear.", gets: "A written scope and price" },
  { title: "Design", text: "We draw the pages, then make a version you can click through on your phone.", gets: "A prototype to approve" },
  { title: "Build", text: "We write the site or app and connect payments, delivery and what else it needs.", gets: "A working version to test" },
  { title: "Launch", text: "We set up the server, domain and SSL, test it all once more, and put it live.", gets: "The live site and its code" },
];

export function Process() {
  return (
    <section id="process" className="site-container pb-[clamp(48px,6vw,88px)]">
      <h2 className="section-title">How we work</h2>
      <RiseList className="mt-6 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex flex-col">
            <div aria-hidden="true" data-play="" className="grid h-[210px] place-items-center overflow-hidden rounded-[24px] bg-brand-soft">
              {STEP_ART[i]}
            </div>
            <h3 className="mt-5 text-xl">
              {i + 1}. {step.title}
            </h3>
            <p className="mb-3 mt-1.5">{step.text}</p>
            <p className="mt-auto font-semibold text-brand-deep">
              <span className="sr-only">You get: </span>
              {step.gets}
            </p>
          </li>
        ))}
      </RiseList>
    </section>
  );
}
