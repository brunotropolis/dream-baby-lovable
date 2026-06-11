import { WHATSAPP_URL } from "../lib/constants";

export default function Contact() {
  return (
    <section className="bg-navy px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-2">
        <img
          src="/images/dream-baby-logo-2-1.png"
          alt="Logo Dream Baby"
          className="mx-auto w-56"
          loading="lazy"
        />
        <div className="text-center md:text-left">
          <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
            FICOU COM ALGUMA DÚVIDA?
          </h2>
          <p className="mt-4 text-white/90">
            Se você tem alguma dúvida sobre o curso, metodologia,
            acompanhamento ou algo mais, chame minha equipe no whats, eles vão
            te orientar e explicar tudo sobre o curso ♥
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-cta-green px-8 py-4 font-button font-bold text-white shadow-lg transition hover:scale-[1.02]"
          >
            CHAMA NO WHATS
          </a>
        </div>
      </div>
    </section>
  );
}
