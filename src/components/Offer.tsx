import { CHECKOUT_URL } from "../lib/constants";

const includes = [
  "acesso imediato ao método",
  "quiz identificar o perfil do seu bebê",
  "acompanhamento individual",
  "1 ano de acesso",
  "07 dias de garantia",
  "🎁 E-book Saltos de Desenvolvimento e Picos de Crescimento",
  "🎁 E-book Atividades para Estimular e Gastar Energia",
  "🎁 Mini Curso A Rotina do Bebê",
];

export default function Offer() {
  return (
    <section id="oferta" className="bg-navy px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <img
          src="/images/METODO-EXCLUSIVO.png"
          alt="Método exclusivo Dream Baby"
          className="w-full"
          loading="lazy"
        />
        <div className="text-center md:text-left">
          <p className="text-lg text-beige">tudo que você vai receber:</p>
          <ul className="mt-4 space-y-2 text-left">
            {includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-white">
                <span className="mt-0.5 text-cta-green">✔</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl bg-cream p-6 text-center md:p-8">
            <p className="text-lg text-navy">em até</p>
            <p className="font-heading text-4xl font-semibold text-navy md:text-5xl">
              12x R$ 20,25
            </p>
            <p className="mt-1 text-lg text-navy">ou à vista por R$ 197</p>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block rounded-full bg-gradient-to-r from-cta-green to-emerald-500 px-6 py-4 font-button text-lg font-bold text-white shadow-lg transition hover:scale-[1.02]"
            >
              CLIQUE AQUI E GARANTA SEU DREAM BABY
            </a>
          </div>
          <img
            src="/images/724f6f_d5b71e63b4bb4d3c8747f79979c383a6mv2.avif"
            alt="Formas de pagamento aceitas"
            className="mx-auto mt-6 w-full max-w-xs"
            loading="lazy"
          />
          <div className="mt-4 flex items-center justify-center gap-6 text-sm text-[#EFEFEF]">
            <span>🔒 Compra 100% segura</span>
            <span>⚡ Acesso imediato</span>
          </div>
        </div>
      </div>
    </section>
  );
}
