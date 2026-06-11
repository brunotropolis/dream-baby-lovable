import SectionDivider from "./SectionDivider";

const items = [
  "/images/lista_dreambaby-1.png",
  "/images/lista_dreambaby-2.png",
  "/images/lista_dreambaby-3.png",
  "/images/lista_dreambaby-4.png",
  "/images/lista_dreambaby-5.png",
];

export default function PainPoints() {
  return (
    <section className="bg-white px-4 pb-12 md:pb-16">
      <SectionDivider />
      <div className="mx-auto max-w-6xl pt-14 text-center">
        <h2 className="font-heading text-3xl font-semibold text-navy md:text-5xl">
          Você está vivendo isso?
        </h2>
        <div className="mt-10 grid grid-cols-2 items-start gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-6">
          {items.map((src) => (
            <img
              key={src}
              src={src}
              alt="Situação comum de mães com dificuldade no sono do bebê"
              className="w-full"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
