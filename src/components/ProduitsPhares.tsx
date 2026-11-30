import Link from "next/link";
import ProduitCard from "./ProduitCard";
import { produitsPhares } from "@/data/projects";

export default function ProduitsPhares() {
  return (
    <section aria-labelledby="phares-titre" className="border-t border-white/10 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div data-reveal="">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">02 — Produits phares</p>
            <h2 id="phares-titre" className="text-3xl font-bold uppercase sm:text-5xl">
              Ce qu&apos;on construit
            </h2>
          </div>
          <Link href="/produits" className="text-sm font-medium text-accent hover:underline">
            Tous les produits <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul data-reveal-stagger="" className="mt-12 grid gap-5 md:grid-cols-3">
          {produitsPhares.map((p) => (
            <li key={p.slug}>
              <ProduitCard projet={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
