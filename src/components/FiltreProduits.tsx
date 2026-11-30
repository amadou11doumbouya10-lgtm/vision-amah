"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { dureeMs, jeton, mouvementReduit } from "@/lib/mouvement";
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
  const grilleRef = useRef<HTMLUListElement>(null);
  const positions = useRef(new Map<string, DOMRect>());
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

  const memoriserPositions = () => {
    grilleRef.current?.querySelectorAll<HTMLElement>("li[data-slug]").forEach((li) => {
      positions.current.set(li.dataset.slug!, li.getBoundingClientRect());
    });
  };

  // Animation FLIP : les cartes restantes glissent de leur ancienne place à la
  // nouvelle, les cartes qui arrivent font leur mise au point.
  useLayoutEffect(() => {
    const avant = positions.current;
    if (!avant.size || mouvementReduit()) {
      avant.clear();
      return;
    }
    const duree = dureeMs("--motion-base");
    const courbe = jeton("--ease-vision");
    grilleRef.current?.querySelectorAll<HTMLElement>("li[data-slug]").forEach((li) => {
      const ancien = avant.get(li.dataset.slug!);
      const nouveau = li.getBoundingClientRect();
      if (ancien) {
        const dx = ancien.left - nouveau.left;
        const dy = ancien.top - nouveau.top;
        if (dx || dy) {
          li.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: duree, easing: courbe });
        }
      } else {
        li.animate(
          [
            { opacity: 0, filter: `blur(${jeton("--flou-mise-au-point")})`, transform: "translateY(12px)" },
            { opacity: 1, filter: "blur(0)", transform: "none" },
          ],
          { duration: duree, easing: courbe, fill: "backwards" },
        );
      }
    });
    avant.clear();
  }, [filtre]);

  const choisir = (f: Filtre) => {
    memoriserPositions();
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
      <ul ref={grilleRef} data-reveal-stagger="" className="grille-produits mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => (
          <li key={p.slug} data-slug={p.slug}>
            <ProduitCard projet={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
