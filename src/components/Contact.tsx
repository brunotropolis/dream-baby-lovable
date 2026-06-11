import { WHATSAPP_URL } from "../lib/constants";

export default function Contact() {
  return (
    <section className="bg-[#075E54] px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-2">
        <img
          src="/images/dream-baby-logo-2-1.png"
          alt="Celular com WhatsApp na mão"
          className="mx-auto w-64"
          loading="lazy"
        />
        <div className="text-center">
          <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
            FICOU COM ALGUMA DÚVIDA?
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-white/90">
            Se você tem alguma dúvida sobre o curso, metodologia,
            acompanhamento ou algo mais, chame minha equipe no whats, eles vão
            te orientar e explicar tudo sobre o curso ♥
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-[#25D366] px-8 py-4 font-heading text-lg font-bold text-black shadow-lg transition hover:scale-[1.02]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5 14.1c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.5-2.6-1.1-4.3-3.8-4.4-3.9-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9.9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 2c.1.1.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.7-.9c.2-.3.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.1.1.6-.1 1.2z" />
            </svg>
            CHAMA NO WHATS
          </a>
        </div>
      </div>
    </section>
  );
}
