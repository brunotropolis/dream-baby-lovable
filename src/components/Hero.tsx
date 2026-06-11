import { useEffect } from "react";

export default function Hero() {
  useEffect(() => {
    const s = document.createElement("script");
    s.src =
      "https://scripts.converteai.net/1e9d3663-4e9d-45cb-9c39-1d16362c41e5/players/67a1e1cbae40d3b52e9a7c16/v4/player.js";
    s.async = true;
    document.head.appendChild(s);
    return () => {
      document.head.removeChild(s);
    };
  }, []);

  return (
    <section className="bg-navy px-4 py-12 md:py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mx-auto max-w-2xl font-heading text-3xl font-semibold leading-tight text-pink-pale md:text-5xl">
          como ensinar seu bebê a dormir sozinho no berço e sem deixar
          chorando.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-semibold text-white md:text-xl">
          Em 30 minutos você assiste as aulas do perfil do seu bebê e já começa
          a aplicar hoje.
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-lg text-white/90">
          Um passo a passo que respeita o ritmo do seu bebê e te devolve um
          sono de qualidade para toda família
        </p>
        <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-xl border border-pink-pale/40">
          <vturb-smartplayer
            id="vid-67a1e1cbae40d3b52e9a7c16"
            style={{ display: "block", margin: "0 auto", width: "100%" }}
          />
        </div>
      </div>
    </section>
  );
}
