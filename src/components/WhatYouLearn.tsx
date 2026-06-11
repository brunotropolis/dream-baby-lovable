import CheckPill from "./CheckPill";

const topics = [
  "Como ensinar seu bebê a dormir no berço, sem choro",
  "Como organizar sonecas e a noite de sono",
  "O que fazer para reduzir despertares noturnos",
  "Como criar uma rotina de sono que funciona para vocês",
  "Como lidar com regressões do sono",
  "Como agir nos saltos de desenvolvimento",
];

export default function WhatYouLearn() {
  return (
    <section className="bg-navy px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <img
          src="/images/DREAM-BABY-linha-visual-0ut25-4-1.png"
          alt="Fazendo parte do Dream Baby você vai descobrir"
          className="mx-auto w-full max-w-sm"
          loading="lazy"
        />
        <div>
          <ul className="space-y-3">
            {topics.map((t) => (
              <CheckPill key={t}>{t}</CheckPill>
            ))}
          </ul>
          <p className="mt-6 text-xl text-white">
            <strong>E o melhor: </strong>você pode aplicar tudo hoje mesmo, sem
            mudar sua rotina inteira!
          </p>
        </div>
      </div>
    </section>
  );
}
