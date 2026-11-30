import Link from "next/link";
import { chiffres } from "@/data/projects";
import { poles } from "@/data/poles";
import HeroVisuel from "./HeroVisuel";

// Chiffres vérifiables, calculés depuis projects.ts et poles.ts : rien n'est
// saisi à la main (plus de « 10h », « ×3 » ni « 0€ »).
const faits = [
  { valeur: chiffres.projetsClientsLivres, label: "projets clients livrés" },
  { valeur: chiffres.produitsDisponibles, label: "produits disponibles" },
  { valeur: poles.length, label: "pôles technologiques" },
  { texte: "Conakry", label: "conçu pour l'Afrique" },
];

// Titre révélé mot par mot (mise au point sans opacité : peint dès la première
// image, le LCP n'attend pas). 5 mots × 60 ms + 320 ms < 600 ms.
function Mot({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <span className="mot" style={{ "--i": i } as React.CSSProperties}>
      {children}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="hero relative w-full overflow-hidden bg-background pb-20 pt-32 lg:pb-32 lg:pt-40">
      <div
        aria-hidden="true"
        className="hero-fond pointer-events-none absolute inset-0 overflow-hidden"
      />
      <div aria-hidden="true" className="hero-halo" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          <p className="entree-hero inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex animate-ping motion-reduce:animate-none h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponible pour de nouveaux projets · Réponse sous 24 h
          </p>
          <h1 className="titre-hero mt-8 text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl xl:text-[4.25rem]">
            {/* L'espace garde « temps. Automatisez » séparés dans le texte lu par Google. */}
            <Mot i={0}>Gagnez</Mot> <Mot i={1}>du</Mot> <Mot i={2}>temps.</Mot>{" "}
            <br />
            <span className="text-accent">
              <Mot i={3}>Automatisez</Mot> <Mot i={4}>l&apos;essentiel.</Mot>
            </span>
          </h1>
          <p
            style={{ "--delai": "200ms" } as React.CSSProperties}
            className="entree-hero-nette mt-6 max-w-2xl text-balance text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Vision Amah conçoit des logiciels, des agents IA et des outils
            numériques pour les entreprises guinéennes.
          </p>
          <div
            style={{ "--delai": "280ms" } as React.CSSProperties}
            className="entree-hero mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
          >
            <Link
              href="/contact"
              className="bouton-lumiere relative overflow-hidden rounded-full bg-accent px-7 py-3.5 text-center text-sm font-semibold uppercase tracking-widest-plus text-white transition-colors hover:bg-accent/85 sm:whitespace-nowrap"
            >
              Réserver mon audit gratuit
            </Link>
            <Link
              href="/produits"
              className="rounded-full border border-white/30 px-7 py-3.5 text-center text-sm font-semibold uppercase tracking-widest-plus transition-colors hover:bg-white/10 sm:whitespace-nowrap"
            >
              Voir nos produits <span aria-hidden="true">→</span>
            </Link>
          </div>
          <dl
            style={{ "--delai": "360ms" } as React.CSSProperties}
            className="entree-hero mt-14 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4"
          >
            {faits.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-white/60">{f.label}</dt>
                <dd className="text-3xl font-bold text-white sm:text-4xl">
                  {"texte" in f ? (
                    f.texte
                  ) : (
                    <span
                      className="compteur tabular-nums"
                      data-valeur={f.valeur}
                    >
                      {f.valeur}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div
          style={{ "--delai": "200ms" } as React.CSSProperties}
          className="entree-hero"
        >
          <HeroVisuel />
        </div>
      </div>
    </section>
  );
}
