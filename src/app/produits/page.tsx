import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import FiltreProduits from "@/components/FiltreProduits";
import { produits } from "@/data/projects";
import { metadonneesPage } from "@/lib/seo";

export const metadata = metadonneesPage({
  titre: "Produits",
  description:
    "Les logiciels, agents IA et projets de recherche de Vision Amah, avec leur statut réel : en ligne, bêta, prototype ou en conception.",
  chemin: "/produits",
});

export default function ProduitsPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage
        large
        libelle="Produits"
        titre="Nos logiciels et outils"
        chapeau="Chaque produit affiche son statut réel. Ce qui est en ligne est utilisable aujourd'hui."
      />
      <section aria-label="Liste des produits" className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6">
          <FiltreProduits produits={produits} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
