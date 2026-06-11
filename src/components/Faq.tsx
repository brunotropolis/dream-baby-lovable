import { useState } from "react";
import { faqItems } from "../data/faq";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-white px-4 py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl text-navy md:text-3xl">
          Perguntas Frequentes
        </h2>
        <div className="mt-8 space-y-3">
          {faqItems.map((item, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-navy/15">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 bg-navy/5 px-5 py-4 text-left font-semibold text-navy transition hover:bg-navy/10"
                aria-expanded={open === i}
              >
                <span>{item.question}</span>
                <span className="shrink-0 text-xl">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <div className="whitespace-pre-line px-5 py-4 text-black/85">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
