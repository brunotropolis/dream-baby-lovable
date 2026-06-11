const stats = [
  { value: "+21.000", label: "alunas" },
  { value: "+778.000", label: "inscritos" },
  { value: "+624.000", label: "seguidores" },
  { value: "+650.000", label: "seguidores" },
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
            <div key={i} className="text-center">
              <p className="font-heading text-2xl font-semibold text-white md:text-3xl">
                {s.value}
              </p>
              <p className="text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
