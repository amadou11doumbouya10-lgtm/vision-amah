import Link from "next/link";
import { chiffres } from "@/data/projects";
import { poles } from "@/data/poles";

// Chiffres vérifiables, calculés depuis projects.ts et poles.ts : rien n'est
// saisi à la main (plus de « 10h », « ×3 » ni « 0€ »).
const faits = [
  { valeur: chiffres.projetsClientsLivres, label: "projets clients livrés" },
  { valeur: chiffres.produitsEnLigne, label: "produits en ligne" },
  { valeur: poles.length, label: "pôles technologiques" },
  { texte: "Conakry", label: "conçu pour l'Afrique" },
];

export default function Hero() {
  return (
    <section className="hero relative w-full overflow-hidden bg-background pb-20 pt-32 lg:pb-24 lg:pt-40">
      <div aria-hidden="true" className="hero-fond pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex animate-ping motion-reduce:animate-none h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Disponible pour de nouveaux projets · Réponse sous 24 h
        </p>
        <h1 className="titre-hero mt-8 max-w-4xl text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
          {/* L'espace garde « temps. Automatisez » séparés dans le texte lu par Google. */}
          Gagnez du temps.{" "}
          <br />
          <span className="text-accent">Automatisez l&apos;essentiel.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-white/70 sm:text-lg">
          Vision Amah conçoit des logiciels, des agents IA et des outils numériques pour les entreprises guinéennes.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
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
        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
          {faits.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-white/60">{f.label}</dt>
              <dd className="text-3xl font-bold text-white sm:text-4xl">
                {"texte" in f ? f.texte : <span className="compteur" data-valeur={f.valeur}>{f.valeur}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
