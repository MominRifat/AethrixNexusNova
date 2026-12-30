import { Commitments } from "../Commitments";
import { ContactForm } from "./ContactForm";
import { ContactScene } from "./ContactScene";
import { ContactWays } from "./ContactWays";

/** The greeting and the form side by side, then other ways to reach us. */
export function Contact({ level = "h2" }: { level?: "h1" | "h2" }) {
  return (
    <section id="contact" className="scroll-mt-20 px-2.5 pb-12 pt-2 lg:px-4 lg:pb-16">
      <div className="relative isolate mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[28px] bg-[#2a6bd9] text-white xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]">
        <ContactScene level={level} />
        <div className="grid p-2.5 pt-0 sm:p-4 sm:pt-0 xl:p-5">
          <ContactForm />
        </div>
      </div>
      <div className="site-container mt-8 lg:mt-10">
        <ContactWays />
        <Commitments className="mt-4" />
      </div>
    </section>
  );
}
