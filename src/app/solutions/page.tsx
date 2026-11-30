import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import { piliers } from "@/data/solutions";
import { getProject, lienProjet } from "@/data/projects";
import { metadonneesPage } from "@/lib/seo";

export const metadata = metadonneesPage({
  titre: "Solutions pour les PME",
  description:
    "Automatisation et IA, sites et boutiques en ligne, logiciels métier, design et visibilité : ce que Vision Amah fait pour les PME guinéennes, avec des délais clairs.",
  chemin: "/solutions",
});

export default function SolutionsPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage
        libelle="Solutions"
        titre="Ce que nous faisons pour vous"
        chapeau="Quatre piliers pour les PME guinéennes. On commence toujours par un audit gratuit de 30 minutes, puis un devis à prix fixe sous 48 h."
      >
        <nav aria-label="Les quatre piliers" className="mt-10 flex flex-wrap gap-2">
          {piliers.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-accent/60 hover:text-white"
            >
              {p.titre}
            </a>
          ))}
        </nav>
      </EnTetePage>

      {piliers.map((pilier, index) => {
        const exemples = pilier.exemples.map((slug) => getProject(slug)).filter((p) => p !== undefined);
        return (
          <section
            key={pilier.id}
            id={pilier.id}
            aria-labelledby={`${pilier.id}-titre`}
            className="scroll-mt-20 border-b border-white/10 bg-background py-20"
          >
            <div className="mx-auto max-w-5xl px-6">
              <p data-reveal="" className="mb-3 font-mono text-xs text-accent">0{index + 1}</p>
              <h2 data-reveal="" id={`${pilier.id}-titre`} className="text-3xl font-bold uppercase sm:text-4xl">
                {pilier.titre}
              </h2>
              <p data-reveal="" className="mt-4 max-w-2xl text-balance text-lg leading-relaxed text-white/70">{pilier.probleme}</p>

              <div data-reveal-stagger="" className="mt-10 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="mb-4 text-xs font-medium uppercase tracking-widest-plus text-accent">Ce que nous livrons</h3>
                  <ul className="space-y-3">
                    {pilier.livrables.map((l) => (
                      <li key={l} className="flex gap-3 text-sm leading-relaxed text-white/80">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-4 text-xs font-medium uppercase tracking-widest-plus text-accent">Pour une PME, concrètement</h3>
                  <ul className="space-y-3">
                    {pilier.casUsage.map((c) => (
                      <li key={c} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/70">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div data-reveal="" className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest-plus text-white/50">Délai indicatif</p>
                  <p className="mt-1 text-sm font-medium text-white">{pilier.delai}</p>
                  {exemples.length > 0 && (
                    <p className="mt-3 text-sm text-white/60">
                      Exemples :{" "}
                      {exemples.map((p, i) => (
                        <span key={p.slug}>
                          {i > 0 && ", "}
                          <Link href={lienProjet(p)} className="text-accent underline-offset-4 hover:underline">
                            {p.name}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
                >
                  Demander un devis
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <Footer />
    </main>
  );
}
