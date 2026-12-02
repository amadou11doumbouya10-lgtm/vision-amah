import Image from "next/image";
import Link from "next/link";
import { poles } from "@/data/poles";
import type { Pole } from "@/data/projects";

// Une illustration et une icône par pôle ; l'icône a sa propre micro-animation
// au survol (classes icone-*, globals.css).
function Icone({ pole }: { pole: Pole }) {
  const commun = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: `icone-${pole} h-6 w-6 text-accent`,
  };
  switch (pole) {
    case "digital-services":
      return (
        <svg {...commun}>
          <g className="engrenage">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
          </g>
        </svg>
      );
    case "software":
      return (
        <svg {...commun}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path className="volet" d="M3 9h18" />
          <path d="M7 6.5h.01M10 6.5h.01" />
        </svg>
      );
    case "ai":
      return (
        <svg {...commun}>
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <path className="liaisons" d="M7.6 7.2 10.8 16M16.4 7.2 13.2 16M8 6h8" />
        </svg>
      );
    case "labs":
      return (
        <svg {...commun}>
          <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
          <path className="chevrons" d="M10 15l-1.5 1.5L10 18M14 15l1.5 1.5L14 18" />
        </svg>
      );
  }
}

export default function Poles() {
  return (
    <section aria-labelledby="poles-titre" className="border-t border-white/10 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p data-reveal="" className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">01 — Architecture</p>
        <h2 data-reveal="" id="poles-titre" className="text-3xl font-bold uppercase sm:text-5xl">
          Une structure, quatre pôles
        </h2>
        <ul data-reveal-stagger="" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {poles.map((pole) => (
            <li key={pole.id}>
              <Link
                href={pole.lien.href}
                className="carte-pole group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-accent/50"
              >
                {/* Illustration maison du pôle : décorative, le texte dit tout. */}
                <div className="relative aspect-video overflow-hidden border-b border-white/10">
                  <Image
                    src={pole.illustration}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-slow ease-vision group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6">
                  {/* L'icône est posée à cheval sur le bas de l'illustration. */}
                  <span className="relative -mt-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#0d111b] shadow-lg">
                    <Icone pole={pole.id} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">{pole.nom}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{pole.phrase}</p>
                  <span className="mt-5 text-sm font-medium text-accent">
                    {pole.lien.label} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
