const benefits = [
  <>
    Descobrir o <b>perfil de sono do seu bebê</b> através de um quiz rápido
  </>,
  <>
    Receber aulas <b>curtas, diretas e personalizadas</b>
  </>,
  <>
    Aprender técnicas simples que já ajudaram <b>milhares de mães</b>
  </>,
  <>
    Ter acesso imediato e <b>aplicar já no primeiro dia</b>
  </>,
];

export default function SleepProfiles() {
  return (
    <section className="bg-navy px-4 py-12 md:py-16">
      <div className="mx-auto max-w-4xl text-center">
        <img
          src="/images/DREAM-BABY-linha-visual-0ut25-1.png"
          alt="Perfis de sono do Método Dream Baby"
          className="mx-auto w-full max-w-2xl"
          loading="lazy"
        />
        <p className="mt-8 text-xl text-white md:text-2xl">
          Cada bebê tem um <strong>perfil de sono diferente</strong>
          <br />
          Por isso, o que funciona para um pode não funcionar para outro
        </p>
        <h2 className="mt-10 text-3xl text-pink-soft md:text-4xl">
          <strong>No Dream Baby, você vai:</strong>
        </h2>
        <ul className="mx-auto mt-8 max-w-xl space-y-4 rounded-2xl bg-white p-6 text-left md:p-8">
          {benefits.map((b, i) => (
            <li key={i} className="flex items-start gap-3 text-lg text-black">
              <span className="mt-0.5 text-cta-green">✔</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-xl md:text-2xl">
          <span className="text-pink-soft">
            O Dream Baby é feito para a vida real:
          </span>{" "}
          <strong className="text-white">
            prático, sem enrolação e 100% sem choro!
          </strong>
        </p>
      </div>
    </section>
  );
}
