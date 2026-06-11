const groups = [
  {
    bg: "bg-blue-card",
    images: ["/images/10-1-1.png", "/images/11-2.png"],
  },
  {
    bg: "bg-cream",
    images: [
      "/images/DREAM-BABY-linha-visual-0ut25-8-1-1-1.png",
      "/images/13-1.png",
    ],
  },
  {
    bg: "bg-pink-card",
    images: ["/images/14-1.png", "/images/15-1.png"],
  },
];

export default function Testimonials() {
  return (
    <>
      <section className="bg-navy px-4 py-12 md:py-16">
        <h2 className="text-center text-3xl text-white md:text-5xl">
          <strong>quem já está seguindo esses passos:</strong>
        </h2>
      </section>
      <section className="grid md:grid-cols-3">
        {groups.map((g, i) => (
          <div key={i} className={`${g.bg} flex flex-col items-center gap-6 px-6 py-10`}>
            {g.images.map((src) => (
              <img
                key={src}
                src={src}
                alt="Depoimento de mãe que aplicou o Método Dream Baby"
                className="w-full max-w-sm rounded-xl"
                loading="lazy"
              />
            ))}
          </div>
        ))}
      </section>
    </>
  );
}
