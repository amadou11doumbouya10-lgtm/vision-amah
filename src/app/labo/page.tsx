import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import StatusBadge from "@/components/StatusBadge";
import TerminalAmahLang from "@/components/TerminalAmahLang";
import AmahCoreSchema from "@/components/AmahCoreSchema";
import { suffixeType } from "@/components/ProduitCard";
import { getProject } from "@/data/projects";
import { posts } from "@/data/blog";
import { fondateur } from "@/data/fondateur";
import { metadonneesPage } from "@/lib/seo";

export const metadata = metadonneesPage({
  titre: "Amah Labs",
  description:
    "La recherche de Vision Amah, depuis Conakry : AmahLang, un langage de programmation en conception, Données Guinée, Amah Core, et nos notes techniques.",
  chemin: "/labo",
});

export default function LaboPage() {
  const amahlang = getProject("amahlang")!;
  const donnees = getProject("donnees-guinee")!;
  const core = getProject("amah-core")!;
  const notes = posts.filter((p) => p.tag !== "Conseils");

  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage
        large
        libelle="Amah Labs"
        titre="Recherche et open source, depuis Conakry"
        chapeau="Les technologies de fond que nous construisons sur le long terme, en public."
      />

      <section aria-label="Projets du labo" className="bg-background py-16">
        <div
          data-reveal-stagger=""
          className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-[1.4fr_1fr]"
        >
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">{amahlang.name}</h2>
              <StatusBadge
                statut={amahlang.status}
                suffixe={suffixeType(amahlang)}
              />
            </div>
            <p className="mt-3 leading-relaxed text-white/70">
              {amahlang.tagline}
            </p>
            <div className="mt-6">
              <TerminalAmahLang />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Premier test : le lexer prototype, écrit en Python, découpe ce
              programme d&apos;exemple. La syntaxe est une proposition, encore à
              valider.
            </p>
            <Link
              href={`/produits/${amahlang.slug}`}
              className="mt-5 inline-block text-sm font-medium text-accent hover:underline"
            >
              Voir la fiche AmahLang <span aria-hidden="true">→</span>
            </Link>
          </article>

          <div className="grid gap-6">
            {[donnees, core].map((p) => (
              <article
                key={p.slug}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                {p.image && (
                  <div className="relative aspect-video border-b border-white/10 bg-[#0b1220]">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 35vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <StatusBadge statut={p.status} suffixe={suffixeType(p)} />
                  <h2 className="mt-4 text-xl font-bold">{p.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {p.tagline}
                  </p>
                  {!p.sansFiche && (
                    <Link
                      href={`/produits/${p.slug}`}
                      className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
                    >
                      Voir la fiche <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AmahCoreSchema />

      <section
        aria-labelledby="contribuer-titre"
        className="bg-background pb-16"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div
            data-reveal=""
            className="flex flex-col gap-6 rounded-2xl border border-accent/30 bg-accent/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div>
              <h2 id="contribuer-titre" className="text-xl font-bold">
                Développeur ou étudiant ?
              </h2>
              {/* Pas encore d'appel à contribuer : aucun dépôt open source n'est publié. */}
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
                Nos projets open source ne sont pas encore publiés. Suivez-nous
                sur GitHub pour être prévenu de l&apos;ouverture du dépôt
                d&apos;AmahLang. Les étudiants de Conakry seront les bienvenus.
              </p>
            </div>
            <a
              href={fondateur.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
            >
              Suivre sur GitHub
            </a>
          </div>
        </div>
      </section>

      {notes.length > 0 && (
        <section
          aria-labelledby="notes-titre"
          className="border-t border-white/10 bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-6">
            <h2 id="notes-titre" className="mb-8 text-2xl font-bold uppercase">
              Notes techniques
            </h2>
            <ul className="grid gap-4">
              {notes.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block rounded-2xl border border-white/10 p-6 transition-colors hover:border-accent/50"
                  >
                    <p className="text-xs text-white/50">
                      {post.tag} ·{" "}
                      {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}{" "}
                      · {post.readingMinutes}&nbsp;min
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {post.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
