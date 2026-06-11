const items = [
  "/images/lista_dreambaby-1.png",
  "/images/lista_dreambaby-2.png",
  "/images/lista_dreambaby-3.png",
  "/images/lista_dreambaby-4.png",
  "/images/lista_dreambaby-5.png",
];

export default function PainPoints() {
  return (
    <section className="bg-white px-4 py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <img
          src="/images/Setinha.png"
          alt=""
          className="mx-auto mb-6 w-12"
          aria-hidden="true"
        />
        <h2 className="font-heading text-3xl font-semibold text-navy md:text-5xl">
          Você está vivendo isso?
        </h2>
        <div className="mt-10 flex flex-col items-center gap-4">
          {items.map((src) => (
            <img
              key={src}
              src={src}
              alt="Situação comum de mães com dificuldade no sono do bebê"
              className="w-full max-w-xl"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
