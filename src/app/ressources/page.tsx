import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import { insecables, posts, couverture } from "@/data/blog";
import { metadonneesPage } from "@/lib/seo";

export const metadata = metadonneesPage({
  titre: "Ressources",
  description:
    "Guides gratuits pour les commerçants et les PME de Guinée : WhatsApp Business, Google Maps, prix d'un site web.",
  chemin: "/ressources",
});

// Liste des guides « Conseils » : chaque carte mène à l'article sous son
// adresse /blog/…, jamais à une copie (pas de contenu dupliqué).
export default function RessourcesPage() {
  const guides = posts.filter((p) => p.tag === "Conseils");
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage
        large
        libelle="Ressources"
        titre="Guides gratuits"
        chapeau="Des conseils concrets pour vendre et être trouvé en ligne quand on tient un commerce."
      />
      <section aria-label="Guides" className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6">
          <ul data-reveal-stagger="" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-accent/50"
                >
                  <Image src={couverture(post).cover} alt="" width={1200} height={630} className="h-auto w-full border-b border-white/10" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs text-white/50">{post.readingMinutes}&nbsp;min de lecture</p>
                    <h2 className="mt-2 text-lg font-semibold text-white transition-colors group-hover:text-accent">
                      {insecables(post.title)}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{insecables(post.summary)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="mt-10 inline-block text-sm font-medium text-accent hover:underline">
            Tous les articles du blog <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
