import type { ReactNode } from "react";

export function ProcurementFaq({
  items,
}: {
  items: readonly { question: string; answer: ReactNode }[];
}) {
  return (
    <section className="site-section-compact site-container" aria-labelledby="procurement-faq-title">
      <h2 id="procurement-faq-title" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">Procurement FAQs</h2>
      <div className="mt-4 max-w-4xl divide-y divide-line rounded-xl border border-line">
        {items.map(({ question, answer }) => (
          <details key={question} className="px-4 sm:px-5">
            <summary className="cursor-pointer py-3 font-semibold text-brand-800">{question}</summary>
            <div className="pb-4 text-sm leading-6 text-copy">{answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
