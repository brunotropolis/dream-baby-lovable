import CheckPill from "./CheckPill";

const perks = [
  "Você decide quando iniciar o acompanhamento",
  "Atendimento individualizado e humanizado!",
  "Suporte direto no WhatsApp, sem enrolação!",
  "Ajuda em cada passo da sua jornada",
];

export default function WhatsAppSupport() {
  return (
    <section className="bg-white px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <img
          src="/images/2026-06-DREAM-BABY-linha-visual-0ut25-1.png"
          alt="Você não estará sozinha — acompanhamento no WhatsApp"
          className="mx-auto w-full max-w-sm"
          loading="lazy"
        />
        <div>
          <p className="text-lg md:text-xl">
            Além de ter acesso ao método prático que pode fazer seu bebê dormir
            no berço em até 5 dias, você recebe um super bônus exclusivo:
          </p>
          <p className="mt-5 inline-block rounded-lg bg-teal px-5 py-3 text-lg font-bold text-white md:text-xl">
            30 dias de acompanhamento no WhatsApp!
          </p>
          <ul className="mt-5 max-w-md space-y-3">
            {perks.map((p) => (
              <CheckPill key={p} variant="navy">
                {p}
              </CheckPill>
            ))}
          </ul>
          <p className="mt-6 text-lg md:text-xl">
            <strong>Cada bebê é único, e cada família tem sua rotina,</strong>{" "}
            sabemos que algumas famílias precisam de mais tempo para ajustar
            tudo no seu ritmo
            <br />
            <br />
            Você poderá enviar mensagens, áudios e vídeos e receber orientações
            personalizadas
          </p>
        </div>
      </div>
    </section>
  );
}
