const bonuses = [
  { name: "E-book Saltos de Desenvolvimento e Picos de Crescimento", price: "R$ 59" },
  { name: "E-book Atividades para Estimular e Gastar Energia", price: "R$ 59" },
  { name: "Mini Curso A Rotina do Bebê", price: "R$ 87" },
];

export default function Bonuses() {
  return (
    <section className="bg-teal px-4 py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <img
          src="/images/Setinha.png"
          alt=""
          className="mx-auto mb-6 w-12"
          aria-hidden="true"
        />
        <div className="rounded-3xl bg-white p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl">
            Ao entrar no Dream Baby, você recebe{" "}
            <strong>bônus exclusivos:</strong>
          </h2>
          <ul className="mx-auto mt-8 max-w-xl space-y-4 text-left">
            {bonuses.map((b) => (
              <li
                key={b.name}
                className="flex items-start justify-between gap-4 text-lg"
              >
                <span className="text-[#121212]">🎁 {b.name}</span>
                <s className="shrink-0 font-semibold text-[#E21111]">
                  {b.price}
                </s>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg md:text-xl">
            Somando esses bônus, eles custam{" "}
            <strong className="text-[#ff0000]">R$ 205,00</strong> mas
            garantindo o seu acesso no Dream Baby:
            <br />
            <strong>eles vão sair de graça!</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
