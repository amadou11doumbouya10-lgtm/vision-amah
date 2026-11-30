import { STATUTS, type Statut } from "@/data/projects";

// Badges de statut : En ligne et Opérationnel (vert), Bêta (bleu), Prototype
// (orange), En conception (gris). Les classes badge-* portent les animations (globals.css).
const STYLES: Record<Statut, { badge: string; point: string }> = {
  "en-ligne": { badge: "bg-emerald-400/10 text-emerald-300", point: "bg-emerald-400" },
  operationnel: { badge: "bg-emerald-400/10 text-emerald-300", point: "bg-emerald-400" },
  beta: { badge: "bg-accent/15 text-accent", point: "bg-accent" },
  prototype: { badge: "bg-amber-400/10 text-amber-300", point: "bg-amber-400" },
  "en-conception": { badge: "bg-white/10 text-white/70", point: "bg-white/40" },
};

export default function StatusBadge({ statut, suffixe }: { statut: Statut; suffixe?: string }) {
  const style = STYLES[statut];
  return (
    <span
      className={`badge-${statut} inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${style.badge}`}
    >
      <span className={`badge-point h-1.5 w-1.5 rounded-full ${style.point}`} aria-hidden="true" />
      {STATUTS[statut]}
      {suffixe && <span className="text-white/60">· {suffixe}</span>}
    </span>
  );
}
