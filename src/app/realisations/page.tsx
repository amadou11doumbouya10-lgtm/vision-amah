import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import CadreApercu from "@/components/CadreApercu";
import StatusBadge from "@/components/StatusBadge";
import { clients } from "@/data/clients";
import { projetsAvantVisionAmah, projetsClients } from "@/data/projects";
import { metadonneesPage } from "@/lib/seo";

export const metadata = metadonneesPage({
  titre: "Réalisations",
  description:
    "Les projets clients de Vision Amah : le site de MECEF ET FILS, entreprise de BTP de Siguiri, et celui du collectif Les Slameurs de la Nation.",
  chemin: "/realisations",
  image: "/projects/mecef-et-fils.jpg",
});

export default function RealisationsPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage
        large
        libelle="Réalisations"
        titre="Nos projets clients"
        chapeau="Les projets livrés pour nos clients, en ligne et vérifiables."
      />

      {projetsClients.map((projet) => {
        const client = clients.find((c) => c.projet === projet.slug);
        return (
          <article
            key={projet.slug}
            id={projet.slug}
            aria-labelledby={`${projet.slug}-titre`}
            className="scroll-mt-20 border-b border-white/10 bg-background py-20"
          >
            <div data-reveal-stagger="" className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-start">
              <CadreApercu projet={projet} />
              <div>
                <div className="flex items-center gap-4">
                  {client && (
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                      <Image src={client.logo} alt="" width={112} height={112} className="h-full w-full object-contain" />
                    </span>
                  )}
                  <div>
                    <h2 id={`${projet.slug}-titre`} className="text-2xl font-bold uppercase sm:text-3xl">
                      {projet.name}
                    </h2>
                    {client && <p className="text-sm text-white/60">{client.activite}</p>}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <StatusBadge statut={projet.status} />
                  {client && (
                    <span className="rounded-full border border-accent/40 px-2.5 py-1 text-[11px] font-medium text-accent">
                      {client.relation}
                    </span>
                  )}
                </div>
                <h3 className="mb-2 mt-8 text-xs font-medium uppercase tracking-widest-plus text-accent">Le besoin</h3>
                <p className="leading-relaxed text-white/80">{projet.problem}</p>
                <h3 className="mb-3 mt-8 text-xs font-medium uppercase tracking-widest-plus text-accent">Ce que nous avons fait</h3>
                <p className="leading-relaxed text-white/70">{projet.description}</p>
                {projet.features && (
                  <ul className="mt-6 space-y-2">
                    {projet.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm leading-relaxed text-white/70">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                {client?.temoignage && (
                  <figure className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                    <blockquote className="text-lg leading-relaxed text-white">« {client.temoignage.texte} »</blockquote>
                    <figcaption className="mt-3 text-sm text-white/60">
                      {client.temoignage.nom}, {client.temoignage.role}
                    </figcaption>
                  </figure>
                )}
                {projet.url && (
                  <a
                    href={projet.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
                  >
                    {projet.urlLabel ?? "Voir le site"}
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}

      {projetsAvantVisionAmah.length > 0 && (
        <section aria-labelledby="avant-titre" className="bg-background py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 id="avant-titre" className="text-2xl font-bold uppercase sm:text-3xl">
              Avant Vision Amah
            </h2>
            <p className="mt-3 max-w-2xl text-white/60">
              Nos premiers projets, réalisés en binôme avant la création de Vision Amah, fin 2025.
            </p>
            <div data-reveal-stagger="" className="mt-10 grid gap-6 md:grid-cols-2">
              {projetsAvantVisionAmah.map((projet) => (
                <article
                  key={projet.slug}
                  id={projet.slug}
                  className="scroll-mt-20 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                >
                  {projet.image && (
                    <div className="relative aspect-video bg-[#0b1220]">
                      <Image
                        src={projet.image}
                        alt={`Aperçu de ${projet.name}`}
                        fill
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className={projet.fit === "contain" ? "object-contain p-6" : "object-cover"}
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold">{projet.name}</h3>
                      <StatusBadge statut={projet.status} />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{projet.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{projet.description}</p>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-white/50">{projet.stack.join(" · ")}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
