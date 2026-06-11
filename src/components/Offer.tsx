import CheckPill from "./CheckPill";
import { CHECKOUT_URL } from "../lib/constants";

const includes = [
  { text: "acesso imediato ao método", icon: "check" as const },
  { text: "quiz identificar o perfil do seu bebê", icon: "check" as const },
  { text: "acompanhamento individual", icon: "check" as const },
  { text: "1 ano de acesso", icon: "check" as const },
  { text: "07 dias de garantia", icon: "check" as const },
  { text: "E-book Saltos de Desenvolvimento e Picos de Crescimento", icon: "gift" as const },
  { text: "E-book Atividades para Estimular e Gastar Energia", icon: "gift" as const },
  { text: "Mini Curso A Rotina do Bebê", icon: "gift" as const },
];

export default function Offer() {
  return (
    <section id="oferta" className="bg-navy px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <img
          src="/images/METODO-EXCLUSIVO.png"
          alt="Método exclusivo Dream Baby — Dayane dos Anjos"
          className="mx-auto w-full max-w-sm"
          loading="lazy"
        />
        <div className="text-center">
          <p className="text-lg text-beige">tudo que você vai receber:</p>
          <ul className="mx-auto mt-4 max-w-md space-y-3">
            {includes.map((item) => (
              <CheckPill key={item.text} icon={item.icon}>
                {item.text}
              </CheckPill>
            ))}
          </ul>
          <p className="mt-6 text-lg text-beige">em até</p>
          <p className="mt-2 inline-block rounded-[5px] bg-[#F4E391] px-10 py-3 font-heading text-4xl font-semibold text-navy md:text-5xl">
            12x R$ 20,25
          </p>
          <p className="mt-3 text-lg text-beige">ou à vista por R$ 197</p>
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "linear-gradient(247deg, #24C73A 0%, #4BBE62 100%)" }}
            className="mx-auto mt-6 block max-w-sm rounded-[30px] px-8 py-5 font-button text-lg font-bold uppercase leading-snug text-white shadow-lg transition hover:scale-[1.02]"
          >
            Clique aqui e garanta seu Dream Baby
          </a>
          <img
            src="/images/724f6f_d5b71e63b4bb4d3c8747f79979c383a6mv2.avif"
            alt="Pagamento via PIX e Cartão de Crédito"
            className="mx-auto mt-6 w-full max-w-[220px]"
            loading="lazy"
          />
          <div className="mt-4 flex items-center justify-center gap-6 text-sm text-[#EFEFEF]">
            <span>🔒 Compra 100% segura</span>
            <span>✅ Acesso imediato</span>
          </div>
        </div>
      </div>
    </section>
  );
}
