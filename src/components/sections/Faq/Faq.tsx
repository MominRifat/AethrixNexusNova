import { Plus } from "lucide-react";
import { RiseList } from "@/components/store/RiseList";
import { ButtonLink } from "@/components/ui/Button";
import { getFaqs, getSettings } from "@/lib/store";

export async function Faq() {
  const [faqs, { email }] = await Promise.all([getFaqs(), getSettings()]);
  if (faqs.length === 0) return null;
  return (
    <section id="faq" className="site-container grid gap-y-8 lg:grid-cols-[372fr_797fr] lg:gap-x-24">
      <div>
        <h2 className="section-title">Your questions, answered</h2>
        <div className="mt-7 rounded-[20px] bg-brand-soft px-6 pb-6 pt-[22px] text-[15px]">
          <h3 className="text-[17px] leading-6 tracking-normal">Not answered here?</h3>
          <p className="mt-1">Write to us in Bangla or English.</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            <ButtonLink href="/contact" variant="line">
              Contact us
            </ButtonLink>
            <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center break-all font-semibold text-brand hover:underline">
              {email}
            </a>
          </div>
        </div>
      </div>
      <RiseList as="div">
        {faqs.map((item, i) => (
          <details key={item.id} name="faq" open={i === 0} className="faq group border-b border-line last:border-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] text-lg font-semibold leading-[25px] text-ink transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus size={20} aria-hidden="true" className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-[702px] pb-6 leading-[25.6px]">{item.answer}</p>
          </details>
        ))}
      </RiseList>
    </section>
  );
}
