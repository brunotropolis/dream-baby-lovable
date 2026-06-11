import { useState } from "react";
import { faqItems } from "../data/faq";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white px-4 py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl text-navy md:text-3xl">
          Perguntas Frequentes
        </h2>
        <div className="mt-8 space-y-4">
          {faqItems.map((item, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center gap-3 rounded-lg bg-[#F8FAFC] p-4 text-left font-semibold text-navy transition hover:bg-navy/5"
                aria-expanded={open === i}
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-navy text-[10px] leading-none text-white">
                  {open === i ? "−" : "+"}
                </span>
                <span>{item.question}</span>
              </button>
              {open === i && (
                <div className="whitespace-pre-line px-4 py-4 text-sm leading-relaxed text-navy/80">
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
