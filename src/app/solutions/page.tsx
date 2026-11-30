import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import { piliers } from "@/data/solutions";
import { getProject, lienProjet } from "@/data/projects";
import { metadonneesPage } from "@/lib/seo";

// Icône de chaque pilier (trait fin, couleur d'accent).
function IconePilier({ id }: { id: string }) {
  const chemins: Record<string, string> = {
    automatisation: "M13 2 4 14h7l-1 8 9-12h-7z",
    "sites-boutiques": "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
    "logiciels-metier": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    "design-visibilite":
      "M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.2-1.6-.4-1 .3-2.4 1.6-2.4H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10zM7.5 11h.01M10 7.5h.01M15 7.5h.01",
  };
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-6 w-6"
      >
        <path d={chemins[id]} />
      </svg>
    </span>
  );
}

export const metadata = metadonneesPage({
  titre: "Nos services",
  description:
    "Automatisation et IA, sites et boutiques en ligne, logiciels métier, design et visibilité : ce que Vision Amah fait pour les PME guinéennes, avec des délais clairs.",
  chemin: "/solutions",
});

export default function SolutionsPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage
        libelle="Services"
        titre="Nos services"
        chapeau="Quatre piliers pour les PME guinéennes. On commence toujours par un audit gratuit de 30 minutes, puis un devis à prix fixe sous 48 h."
      >
        <nav
          aria-label="Les quatre piliers"
          className="mt-10 flex flex-wrap gap-2"
        >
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
        const exemples = pilier.exemples
          .map((slug) => getProject(slug))
          .filter((p) => p !== undefined);
        return (
          <section
            key={pilier.id}
            id={pilier.id}
            aria-labelledby={`${pilier.id}-titre`}
            className="scroll-mt-20 border-b border-white/10 bg-background py-20"
          >
            <div className="mx-auto max-w-5xl px-6">
              <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
                <div>
                  <div data-reveal="" className="flex items-center gap-4">
                    <IconePilier id={pilier.id} />
                    <p className="font-mono text-xs text-accent">
                      0{index + 1}
                    </p>
                  </div>
                  <h2
                    data-reveal=""
                    id={`${pilier.id}-titre`}
                    className="mt-5 text-3xl font-bold uppercase sm:text-4xl"
                  >
                    {pilier.titre}
                  </h2>
                  <p
                    data-reveal=""
                    className="mt-4 max-w-2xl text-balance text-lg leading-relaxed text-white/70"
                  >
                    {pilier.probleme}
                  </p>
                </div>
                <div
                  data-reveal=""
                  className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-white/10"
                >
                  <Image
                    src={pilier.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                data-reveal-stagger=""
                className="mt-10 grid gap-8 md:grid-cols-2"
              >
                <div>
                  <h3 className="mb-4 text-xs font-medium uppercase tracking-widest-plus text-accent">
                    Ce que nous livrons
                  </h3>
                  <ul className="space-y-3">
                    {pilier.livrables.map((l) => (
                      <li
                        key={l}
                        className="flex gap-3 text-sm leading-relaxed text-white/80"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-4 text-xs font-medium uppercase tracking-widest-plus text-accent">
                    Pour une PME, concrètement
                  </h3>
                  <ul className="space-y-3">
                    {pilier.casUsage.map((c) => (
                      <li
                        key={c}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/70"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                data-reveal=""
                className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-xs uppercase tracking-widest-plus text-white/50">
                    Délai indicatif
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {pilier.delai}
                  </p>
                  {exemples.length > 0 && (
                    <p className="mt-3 text-sm text-white/60">
                      Exemples :{" "}
                      {exemples.map((p, i) => (
                        <span key={p.slug}>
                          {i > 0 && ", "}
                          <Link
                            href={lienProjet(p)}
                            className="text-accent underline-offset-4 hover:underline"
                          >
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
