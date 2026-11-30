"use client";

import { useEffect, useState } from "react";
import ProduitCard from "./ProduitCard";
import StatusBadge from "./StatusBadge";
import { poles } from "@/data/poles";
import { STATUTS, type Pole, type Project, type Statut } from "@/data/projects";

type Filtre = "tous" | Pole;

// Filtre de /produits. Le pôle choisi se lit et s'écrit dans l'ancre de
// l'adresse (/produits#ai), pour que les liens des cartes de pôles y mènent.
// Sans JavaScript, toutes les cartes restent affichées.
export default function FiltreProduits({ produits }: { produits: Project[] }) {
  const [filtre, setFiltre] = useState<Filtre>("tous");
  const polesPresents = poles.filter((p) => produits.some((produit) => produit.pole === p.id));

  useEffect(() => {
    const lire = () => {
      const ancre = window.location.hash.slice(1);
      setFiltre(polesPresents.some((p) => p.id === ancre) ? (ancre as Pole) : "tous");
    };
    lire();
    window.addEventListener("hashchange", lire);
    return () => window.removeEventListener("hashchange", lire);
    // polesPresents dérive des props, stables pour la page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choisir = (f: Filtre) => {
    setFiltre(f);
    history.replaceState(null, "", f === "tous" ? window.location.pathname : `#${f}`);
  };

  const visibles = produits.filter((p) => filtre === "tous" || p.pole === filtre);
  const boutons: { id: Filtre; label: string }[] = [
    { id: "tous", label: "Tous" },
    ...polesPresents.map((p) => ({ id: p.id, label: p.court })),
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par pôle">
        {boutons.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => choisir(b.id)}
            aria-pressed={filtre === b.id}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              filtre === b.id
                ? "border-accent bg-accent text-white"
                : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap gap-3" aria-label="Légende des statuts">
        {(Object.keys(STATUTS) as Statut[]).map((s) => (
          <li key={s}>
            <StatusBadge statut={s} />
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">
        {visibles.length} produit{visibles.length > 1 ? "s" : ""} affiché{visibles.length > 1 ? "s" : ""}
      </p>
      <ul className="grille-produits mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => (
          <li key={p.slug} data-slug={p.slug}>
            <ProduitCard projet={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
