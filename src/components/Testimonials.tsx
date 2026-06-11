const groups = [
  {
    bg: "bg-blue-card",
    offset: "md:mt-16",
    images: ["/images/10-1-1.png", "/images/11-2.png"],
  },
  {
    bg: "bg-pink-card",
    offset: "md:mt-0",
    images: ["/images/14-1.png", "/images/15-1.png"],
  },
  {
    bg: "bg-cream",
    offset: "md:mt-28",
    images: [
      "/images/DREAM-BABY-linha-visual-0ut25-8-1-1-1.png",
      "/images/13-1.png",
    ],
  },
];

export default function Testimonials() {
  return (
    <>
      <section className="bg-navy px-4 py-10 md:py-12">
        <h2 className="text-center text-3xl text-white md:text-5xl">
          <strong>quem já está seguindo esses passos:</strong>
        </h2>
      </section>
      <section className="bg-white px-4 py-12 md:py-16">
        <div className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-3">
          {groups.map((g, i) => (
            <div
              key={i}
              className={`${g.bg} ${g.offset} flex flex-col items-center gap-6 rounded-2xl px-5 py-8`}
            >
              {g.images.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt="Depoimento de mãe que aplicou o Método Dream Baby"
                  className="w-full"
                  loading="lazy"
                />
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
