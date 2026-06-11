const stats = [
  {
    value: "+21.000",
    label: "alunas",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M12 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 9c3.5 0 7 1.5 7 4.5V22H5v-6.5C5 12.5 8.5 11 12 11z" />
      </svg>
    ),
  },
  {
    value: "+778.000",
    label: "inscritos",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M23 7.5s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.4-1C16.6 4 12 4 12 4s-4.6 0-7.7.2c-.5.1-1.5.1-2.4 1-.7.7-.9 2.3-.9 2.3S.8 9.4.8 11.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.2 7.6.2s4.6 0 7.7-.2c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8zM9.8 15.3V8.7l6.2 3.3-6.2 3.3z" />
      </svg>
    ),
  },
  {
    value: "+624.000",
    label: "seguidores",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.1-3.1a1.1 1.1 0 1 1 0 2.3 1.1 1.1 0 0 1 0-2.3z" />
      </svg>
    ),
  },
  {
    value: "+650.000",
    label: "seguidores",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M19.6 6.7a4.8 4.8 0 0 1-2.9-1A4.8 4.8 0 0 1 14.8 2h-3.1v13.7a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.7a6.3 6.3 0 0 0-.9-.1 6.1 6.1 0 1 0 6.1 6.1V9.4a8 8 0 0 0 4.7 1.5V7.8c0-.4 0-.7-.1-1.1z" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section className="bg-navy px-4 py-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-heading text-4xl font-semibold text-white md:text-6xl">
          quem vai te ensinar
        </h2>
        <div className="mt-10 grid items-center gap-8 rounded-3xl bg-teal p-6 md:grid-cols-2 md:p-10">
          <img
            src="/images/DREAM-BABY-linha-visual-0ut25-9-2.png"
            alt="Dayane dos Anjos, consultora de sono"
            className="w-full rounded-2xl"
            loading="lazy"
          />
          <div>
            <h3 className="font-heading text-3xl font-semibold text-cream md:text-4xl">
              DAYANE DOS ANJOS
            </h3>
            <div className="mt-4 space-y-3 text-white/95">
              <p>Sou consultora de sono, amamentação e cuidados com o bebê.</p>
              <p>
                <strong>
                  Depois de orientar mais de 10 mil famílias, percebi que cada
                  bebê é único
                </strong>
                , mas que existem padrões de dificuldades com o sono, e foi
                assim que criei os perfis do Método Dream Baby.
              </p>
              <p>
                Meu objetivo é te mostrar que é possível, sim, ensinar seu bebê
                a dormir bem e no berço com leveza, sem deixar chorando,
                respeitando o ritmo dele — e o seu também.
              </p>
              <p>
                Se hoje tudo parece difícil, saiba que existe um caminho mais
                tranquilo e eu estou aqui pra te guiar.
              </p>
              <p>
                E sempre que precisar, minha equipe estará a um clique de
                distância, pronta pra te apoiar.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <span className="text-pink-pale">{s.icon}</span>
              <p className="mt-1 font-heading text-2xl font-semibold text-white md:text-3xl">
                {s.value}
              </p>
              <p className="text-sm text-white/90">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
