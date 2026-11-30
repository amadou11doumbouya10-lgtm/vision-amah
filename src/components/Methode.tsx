import { DELAIS } from "@/data/solutions";

const etapes = [
  { titre: "Audit gratuit", texte: "30 minutes pour comprendre votre activité et repérer ce qui vous fait perdre du temps." },
  { titre: "Devis à prix fixe", texte: "Une proposition claire sous 48 h, sans surprise." },
  {
    titre: "Développement",
    texte: `Site vitrine en ${DELAIS.siteVitrine}, boutique ou application en ${DELAIS.boutiqueOuApplication}.`,
  },
  { titre: "Livraison et formation", texte: "On vous forme pour que votre équipe soit autonome." },
];

// La ligne d'accent entre les étapes se dessine au défilement et chaque étape
// s'allume quand elle l'atteint (Methode.tsx + globals.css, étape animations).
export default function Methode() {
  return (
    <section aria-labelledby="methode-titre" className="border-t border-white/10 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p data-reveal="" className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">04 — Méthode</p>
        <h2 data-reveal="" id="methode-titre" className="text-3xl font-bold uppercase sm:text-5xl">
          Du premier échange à la livraison
        </h2>
        <ol className="methode relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="methode-rail absolute left-[1.1rem] top-0 h-full w-px bg-white/10 md:left-0 md:top-[1.1rem] md:h-px md:w-full" />
          <span
            aria-hidden="true"
            className="methode-ligne absolute left-[1.1rem] top-0 h-full w-px bg-accent md:left-0 md:top-[1.1rem] md:h-px md:w-full"
          />
          {etapes.map((e, i) => (
            <li key={e.titre} className="methode-etape relative pl-14 md:pl-0" data-etape={i}>
              <span className="methode-numero absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-accent bg-background font-mono text-sm text-white md:static">
                {i + 1}
              </span>
              <h3 className="text-lg font-semibold text-white md:mt-6">{e.titre}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{e.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
