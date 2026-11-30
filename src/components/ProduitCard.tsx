import Image from "next/image";
import Link from "next/link";
import StatusBadge from "./StatusBadge";
import { getPole } from "@/data/poles";
import type { Project } from "@/data/projects";

// Précision affichée à côté du statut : AmahLang et Données Guinée seront
// open source, mais aucun dépôt public n'existe encore.
export function suffixeType(projet: Project) {
  if (projet.type === "open-source") return "open source prévu";
  if (projet.type === "outil-interne" && !projet.sansFiche) return "outil interne";
  return undefined;
}

// Carte produit : vrai écran ou illustration en tête, puis pôle, statut,
// nom et accroche.
export default function ProduitCard({ projet }: { projet: Project }) {
  const pole = getPole(projet.pole);
  return (
    <article className="carte-produit group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-accent/50">
      {projet.image && (
        <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-[#0b1220]">
          <Image
            src={projet.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className={`transition-transform duration-slow ease-vision group-hover:scale-[1.03] ${
              projet.fit === "contain" ? "object-contain p-4" : "object-cover object-top"
            }`}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/50">{pole.nom}</span>
          <StatusBadge statut={projet.status} suffixe={suffixeType(projet)} />
        </div>
        <h3 className="text-lg font-semibold text-white">{projet.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{projet.tagline}</p>
        {!projet.sansFiche && (
          // Lien étiré : toute la carte est cliquable, un seul lien pour les lecteurs d'écran.
          <Link
            href={`/produits/${projet.slug}`}
            className="mt-5 text-sm font-medium text-accent after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
          >
            Voir la fiche <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}
