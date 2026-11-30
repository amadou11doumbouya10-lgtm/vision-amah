"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as PointerEventReact } from "react";
import { mouvementReduit } from "@/lib/mouvement";
import Reveal from "./Reveal";

// Schéma 3D d'Amah Core (d'après « Schéma Amah Core en 3D », Vision Amah) :
// trois couches empilées, le socle Amah Core en bas, les 4 pôles, puis les
// produits et clients. Affiché sur /labo comme « aperçu futur » : Amah Core est
// en conception, le schéma ne prétend pas qu'il existe déjà (choix validé par
// Vision Amah le 30/11/2026). CSS 3D seulement (transform), sans bibliothèque.
export const SHOW_AMAH_CORE_SECTION = true;

const COUCHES = [
  {
    numero: 1,
    titre: "Amah Core",
    precision: "en conception",
    detail: "Comptes, agents IA, données, API, paiement mobile",
    tuiles: ["Comptes", "Agents IA", "Données", "API", "Paiement mobile"],
    accent: true,
  },
  {
    numero: 2,
    titre: "Les 4 pôles",
    detail: "Digital Services, Software, AI, Labs",
    tuiles: ["Digital Services", "Software", "AI", "Labs"],
  },
  {
    numero: 3,
    titre: "Produits et clients",
    detail: "MarchéPilot, CampusMarket, Amah Agent, MECEF…",
    tuiles: ["MarchéPilot", "CampusMarket", "Amah Agent", "Avatar Amah", "AmahLang", "Données Guinée", "MECEF ET FILS", "Slameurs de la Nation"],
  },
];

// Points d'ancrage (en % du plan) des faisceaux de lumière entre les couches.
const FAISCEAUX = [
  [14, 22],
  [32, 70],
  [50, 35],
  [66, 78],
  [82, 28],
  [90, 64],
];

const VUE_DEPART = { inclinaison: 62, rotation: -28 };
const VUE_PROFIL = { inclinaison: 82, rotation: -10 };

export default function AmahCoreSchema() {
  const [vue, setVue] = useState(VUE_DEPART);
  const [ecart, setEcart] = useState(120);
  const [enPause, setEnPause] = useState(false);
  const [transition, setTransition] = useState(true);
  const scene = useRef<HTMLDivElement>(null);
  const glisse = useRef<{ x: number; y: number; vue: typeof VUE_DEPART } | null>(null);
  const visible = useRef(false);

  // Rotation lente, seulement quand le schéma est à l'écran, sans pause et
  // sans « réduire les animations ».
  useEffect(() => {
    if (mouvementReduit()) {
      setEnPause(true);
      return;
    }
    const el = scene.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(el);
    let image = 0;
    let avant = performance.now();
    const tourner = (t: number) => {
      const dt = t - avant;
      avant = t;
      if (visible.current && !glisse.current) {
        setVue((v) => ({ ...v, rotation: v.rotation + dt * 0.006 }));
      }
      image = requestAnimationFrame(tourner);
    };
    if (!enPause) {
      setTransition(false);
      image = requestAnimationFrame(tourner);
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(image);
    };
  }, [enPause]);

  const allerA = useCallback((cible: typeof VUE_DEPART) => {
    setTransition(true);
    setEnPause(true);
    setVue(cible);
  }, []);

  const tournerDe = (degres: number) => {
    setTransition(true);
    setEnPause(true);
    setVue((v) => ({ ...v, rotation: v.rotation + degres }));
  };

  const surAppui = (e: PointerEventReact<HTMLDivElement>) => {
    glisse.current = { x: e.clientX, y: e.clientY, vue };
    setTransition(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const surDeplacement = (e: PointerEventReact<HTMLDivElement>) => {
    const g = glisse.current;
    if (!g) return;
    setVue({
      rotation: g.vue.rotation + (e.clientX - g.x) * 0.4,
      inclinaison: Math.min(85, Math.max(30, g.vue.inclinaison - (e.clientY - g.y) * 0.25)),
    });
  };
  const surRelache = () => {
    glisse.current = null;
  };

  if (!SHOW_AMAH_CORE_SECTION) return null;

  const bouton =
    "rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-accent/60 hover:bg-white/5";

  return (
    <section aria-labelledby="core-titre" className="relative overflow-hidden border-t border-white/10 bg-background py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.25fr] lg:items-center">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Amah Labs · Aperçu futur
          </p>
          <h2 id="core-titre" className="mt-6 text-balance text-3xl font-bold sm:text-5xl">
            Amah Core, le socle qui relie nos pôles
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
            Une base technique commune, en conception. Demain, nos produits partageront les mêmes briques au lieu de tout
            refaire à chaque fois.
          </p>
          <ol className="mt-8 space-y-4">
            {[...COUCHES].reverse().map((c) => (
              <li key={c.numero} className="flex gap-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-sm ${
                    c.accent ? "border-accent text-accent" : "border-white/20 text-white/80"
                  }`}
                >
                  {c.numero}
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-white">
                    {c.titre}
                    {c.precision && <span className="font-normal text-white/50"> · {c.precision}</span>}
                  </p>
                  <p className="mt-0.5 text-sm text-white/60">{c.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-white/50">Faites glisser le schéma pour le faire tourner.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={bouton} onClick={() => tournerDe(-30)} aria-label="Tourner vers la gauche">
              ↺
            </button>
            <button type="button" className={bouton} onClick={() => tournerDe(30)} aria-label="Tourner vers la droite">
              ↻
            </button>
            <button type="button" className={bouton} onClick={() => allerA(VUE_PROFIL)}>
              Vue de profil
            </button>
            <button type="button" className={bouton} onClick={() => allerA(VUE_DEPART)}>
              Vue de départ
            </button>
            <button type="button" className={bouton} onClick={() => setEnPause((p) => !p)} aria-pressed={enPause}>
              {enPause ? "Lecture" : "Pause"}
            </button>
          </div>
          <label className="mt-6 flex items-center gap-4 text-sm text-white/70">
            Écarter les couches
            <input
              type="range"
              min={40}
              max={150}
              value={ecart}
              onChange={(e) => setEcart(Number(e.target.value))}
              className="w-48 accent-[rgb(var(--accent))]"
            />
          </label>
        </Reveal>

        <div
          ref={scene}
          role="img"
          aria-label="Schéma en trois couches : en bas le socle Amah Core (comptes, agents IA, données, API, paiement mobile), au milieu les quatre pôles, en haut les produits et les clients."
          onPointerDown={surAppui}
          onPointerMove={surDeplacement}
          onPointerUp={surRelache}
          onPointerCancel={surRelache}
          className="core-scene relative mx-auto aspect-square w-full max-w-[34rem] cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          <div
            className="core-monde absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%, -50%) rotateX(${vue.inclinaison}deg) rotateZ(${vue.rotation}deg)`,
              transition: transition ? "transform var(--motion-slow) var(--ease-vision)" : "none",
            }}
          >
            {COUCHES.map((c, i) => (
              <div
                key={c.numero}
                className={`core-couche ${c.accent ? "core-couche-socle" : ""}`}
                style={{ transform: `translateZ(${(i - 1) * ecart}px)` }}
              >
                <p className="core-titre-couche">
                  {c.titre}
                  {c.precision && <span> · {c.precision}</span>}
                </p>
                <div className={`core-tuiles ${c.tuiles.length === 5 ? "core-tuiles-trois" : ""}`}>
                  {c.tuiles.map((t) => (
                    <span key={t} className="core-tuile">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {FAISCEAUX.map(([x, y], i) => (
              <span
                key={i}
                aria-hidden="true"
                className="core-faisceau"
                // Faisceau vertical : part de la couche du haut et descend jusqu'au socle.
                style={
                  {
                    left: `${x}%`,
                    top: `${y}%`,
                    height: `${ecart * 2}px`,
                    "--longueur": `${ecart * 2}px`,
                    transform: `translateZ(${ecart}px) rotateX(-90deg)`,
                  } as React.CSSProperties
                }
              >
                <span className="core-etincelle" style={{ animationDelay: `${i * 0.45}s` }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
