import type { ReactNode } from "react";

// En-tête des pages intérieures : libellé, titre (le seul h1 de la page) et
// chapeau. Le halo reprend l'accent de la marque.
export default function EnTetePage({
  libelle,
  titre,
  chapeau,
  large = false,
  children,
}: {
  libelle: string;
  titre: string;
  chapeau?: string;
  /** Aligne l'en-tête sur un contenu en max-w-7xl (grilles de cartes). */
  large?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-background pb-16 pt-32 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(var(--accent)/0.16),transparent)]"
      />
      <div className={`relative mx-auto px-6 ${large ? "max-w-7xl" : "max-w-5xl"}`}>
        <p className="entree-hero mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
          {libelle}
        </p>
        <h1 className="mise-au-point-titre text-balance text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">
          {titre}
        </h1>
        {chapeau && (
          <p style={{ "--delai": "120ms" } as React.CSSProperties} className="entree-hero mt-6 max-w-2xl text-balance text-base leading-relaxed text-white/70 sm:text-lg">
            {chapeau}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
