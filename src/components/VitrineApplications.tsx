"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import CadreApercu from "./CadreApercu";
import StatusBadge from "./StatusBadge";
import { getPole } from "@/data/poles";
import type { Project } from "@/data/projects";

// « Nos applications » (nom conservé de l'ancien accueil) : une application à
// la fois, en grand, avec son vrai écran ou sa vidéo. Onglets au choix du
// visiteur, sans défilement automatique ; flèches, Début et Fin au clavier.
export default function VitrineApplications({ applications }: { applications: Project[] }) {
  const [actif, setActif] = useState(0);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const app = applications[actif];
  const pole = getPole(app.pole);

  const surTouche = (e: KeyboardEvent<HTMLDivElement>) => {
    const dernier = applications.length - 1;
    const cibles: Record<string, number> = {
      ArrowRight: actif === dernier ? 0 : actif + 1,
      ArrowLeft: actif === 0 ? dernier : actif - 1,
      Home: 0,
      End: dernier,
    };
    if (!(e.key in cibles)) return;
    e.preventDefault();
    setActif(cibles[e.key]);
    onglets.current[cibles[e.key]]?.focus();
  };

  return (
    <section aria-labelledby="applications-titre" className="border-t border-white/10 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">02 — Nos applications</p>
            <h2 id="applications-titre" className="text-3xl font-bold uppercase sm:text-5xl">
              Ce qu&apos;on construit
            </h2>
          </div>
          <Link href="/produits" className="text-sm font-medium text-accent hover:underline">
            Tous les produits <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Applications de Vision Amah"
          onKeyDown={surTouche}
          className="-mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none]"
        >
          {applications.map((a, i) => (
            <button
              key={a.slug}
              ref={(el) => {
                onglets.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`onglet-${a.slug}`}
              aria-selected={i === actif}
              aria-controls="panneau-application"
              tabIndex={i === actif ? 0 : -1}
              onClick={() => setActif(i)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                i === actif ? "border-accent bg-accent text-white" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>

        <div
          key={app.slug}
          id="panneau-application"
          role="tabpanel"
          aria-labelledby={`onglet-${app.slug}`}
          className="panneau-app mt-8 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-center"
        >
          <CadreApercu projet={app} />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/50">{pole.nom}</span>
              <StatusBadge statut={app.status} />
            </div>
            <h3 className="mt-4 text-3xl font-bold">{app.name}</h3>
            <p className="mt-3 text-lg leading-relaxed text-white/80">{app.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              <span className="font-medium text-white/80">Le problème : </span>
              {app.problem}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/produits/${app.slug}`}
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
              >
                Voir la fiche
              </Link>
              {app.url && (
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {app.urlLabel ?? "Ouvrir"}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
