import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import StatusBadge from "@/components/StatusBadge";
import CadreApercu from "@/components/CadreApercu";
import ProduitCard, { suffixeType } from "@/components/ProduitCard";
import TerminalAmahLang from "@/components/TerminalAmahLang";
import CampusMarketMockup from "@/components/CampusMarketMockup";
import { getPole } from "@/data/poles";
import { getProject, lienProjet, produits, produitsAvecFiche, projetsClients, type Project } from "@/data/projects";
import { metadonneesPage, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return produitsAvecFiche.map((p) => ({ slug: p.slug }));
}

function produitDeLaPage(slug: string) {
  const projet = getProject(slug);
  return projet && projet.type !== "client" && !projet.sansFiche ? projet : undefined;
}

// Les réseaux sociaux ne lisent pas le SVG : image par défaut dans ce cas.
function imagePartage(p: Project) {
  return p.image && !p.image.endsWith(".svg") ? p.image : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projet = produitDeLaPage(slug);
  if (!projet) return {};
  return metadonneesPage({
    titre: projet.name,
    description: projet.tagline,
    chemin: `/produits/${projet.slug}`,
    image: imagePartage(projet),
  });
}

const CATEGORIE: Record<string, string> = {
  theamah: "MultimediaApplication",
  campusmarket: "ShoppingApplication",
  "generateur-cours": "EducationalApplication",
};
const CATEGORIE_PAR_POLE = { software: "BusinessApplication", ai: "UtilitiesApplication", labs: "DeveloperApplication", "digital-services": "BusinessApplication" };

function Titre({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-xs font-medium uppercase tracking-widest-plus text-accent">{children}</h2>;
}

export default async function ProduitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projet = produitDeLaPage(slug);
  if (!projet) notFound();

  const pole = getPole(projet.pole);
  const client = projet.client ? projetsClients.find((c) => c.client === projet.client) : undefined;
  const autres = produits.filter((p) => p.pole === projet.pole && p.slug !== projet.slug).slice(0, 3);
  const aUnVisuel = Boolean(projet.image || projet.apercu?.fichier);

  return (
    <main id="main-content" className="bg-background">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: projet.name,
          description: projet.tagline,
          applicationCategory: CATEGORIE[projet.slug] ?? CATEGORIE_PAR_POLE[projet.pole],
          ...(projet.url ? { operatingSystem: "Web", url: projet.url } : {}),
          ...(projet.slug === "amah-agent" ? { operatingSystem: "Windows" } : {}),
          ...(projet.image && !projet.image.endsWith(".svg") ? { image: `${SITE_URL}${projet.image}` } : {}),
          creator: { "@type": "Organization", name: "Vision Amah", url: SITE_URL },
        }}
      />
      <Navbar />

      <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-32 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(var(--accent)/0.16),transparent)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <nav aria-label="Fil d'Ariane" className="mb-6 text-xs text-white/50">
              <Link href="/produits" className="hover:text-white">
                Produits
              </Link>
              <span aria-hidden="true"> / </span>
              <Link href={`/produits#${projet.pole}`} className="hover:text-white">
                {pole.nom}
              </Link>
            </nav>
            <StatusBadge statut={projet.status} suffixe={suffixeType(projet)} />
            <h1 className="mise-au-point-titre mt-4 text-balance text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
              {projet.name}
            </h1>
            <p className="mt-4 text-balance text-lg leading-relaxed text-white/70">{projet.tagline}</p>
            {client && (
              <p className="mt-4 text-sm text-white/60">
                Développé pour{" "}
                <Link href={lienProjet(client)} className="text-accent underline-offset-4 hover:underline">
                  {projet.client}
                </Link>
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {projet.url && (
                <a
                  href={projet.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
                >
                  {projet.urlLabel ?? "Voir le projet"}
                </a>
              )}
              {projet.repoHref && (
                <a
                  href={projet.repoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Voir le code
                </a>
              )}
            </div>
          </div>
          {projet.slug === "amahlang" ? (
            <TerminalAmahLang />
          ) : (
            aUnVisuel && <CadreApercu projet={projet} priorite />
          )}
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div data-reveal-stagger="" className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <Titre>Le problème</Titre>
              <p className="text-balance text-base leading-relaxed text-white">{projet.problem}</p>
            </div>
            <div>
              <Titre>Ce que fait {projet.name}</Titre>
              <p className="text-balance text-base leading-relaxed text-white/70">{projet.description}</p>
            </div>
          </div>

          {projet.features && projet.features.length > 0 && (
            <div className="mt-14">
              <Titre>Fonctionnalités</Titre>
              <ul className="grid gap-3 sm:grid-cols-2">
                {projet.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-white/70">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {projet.videoTelephone && (
            <div className="mt-14" data-reveal="">
              <Titre>En vidéo</Titre>
              <div className="flex flex-col items-center gap-10 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-12 md:flex-row md:justify-center md:gap-16">
                <figure className="w-64 shrink-0">
                  <div className="overflow-hidden rounded-[2rem] border-[6px] border-[#0b1220] bg-[#0b1220] shadow-[0_30px_80px_-30px_rgba(2,107,222,0.6)] ring-1 ring-white/10">
                    {/* Chargée seulement si le visiteur lance la lecture (preload="none"). */}
                    <video
                      className="aspect-[9/16] w-full bg-black object-cover"
                      controls
                      muted
                      playsInline
                      preload="none"
                      poster={projet.videoTelephone.affiche}
                      aria-label={projet.videoTelephone.titre}
                    >
                      <source src={projet.videoTelephone.src} type="video/mp4" />
                    </video>
                  </div>
                  <figcaption className="mt-3 text-center text-xs text-white/60">{projet.videoTelephone.titre}</figcaption>
                </figure>
                {projet.slug === "campusmarket" && (
                  <figure className="shrink-0">
                    <CampusMarketMockup />
                    <figcaption className="mt-24 text-center text-xs text-white/60">Le catalogue, avec des produits de démonstration</figcaption>
                  </figure>
                )}
              </div>
            </div>
          )}

          {projet.pages && (
            <div className="mt-14">
              <Titre>Pages et écrans</Titre>
              <div className="grid gap-4 sm:grid-cols-2">
                {projet.pages.map((page) => (
                  <div key={page.name} className="rounded-xl border border-white/10 p-4">
                    <p className="mb-1 text-sm font-semibold text-white">{page.name}</p>
                    <p className="text-sm leading-relaxed text-white/60">{page.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {projet.architecture && (
            <div className="mt-14">
              <Titre>Architecture</Titre>
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-white/70">
                {projet.architecture}
              </pre>
            </div>
          )}

          {projet.stack.length > 0 && (
            <div className="mt-14">
              <Titre>Technologies</Titre>
              <ul className="flex flex-wrap gap-2">
                {projet.stack.map((t) => (
                  <li key={t} className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest-plus text-white/70">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {autres.length > 0 && (
        <section aria-labelledby="autres-titre" className="border-t border-white/10 bg-background py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 id="autres-titre" className="mb-8 text-2xl font-bold uppercase">
              Autres produits {pole.nom}
            </h2>
            <ul data-reveal-stagger="" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {autres.map((p) => (
                <li key={p.slug}>
                  <ProduitCard projet={p} />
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
