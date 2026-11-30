import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Poles from "@/components/Poles";
import VitrineApplications from "@/components/VitrineApplications";
import { vitrineAccueil } from "@/data/projects";
import Clients from "@/components/Clients";
import Methode from "@/components/Methode";
import DerniersArticles from "@/components/DerniersArticles";
import ToolsMarquee from "@/components/ToolsMarquee";
import FAQ from "@/components/FAQ";
import CtaAudit from "@/components/CtaAudit";
import Footer from "@/components/Footer";
import { metadonneesPage } from "@/lib/seo";

export const metadata = {
  ...metadonneesPage({
    titre: "Logiciels, agents IA et outils numériques à Conakry",
    description:
      "Vision Amah conçoit des logiciels, des agents IA et des outils numériques pour les entreprises guinéennes. Audit gratuit de 30 minutes, réponse sous 24 h.",
    chemin: "/",
  }),
  // Titre de l'accueil sans le gabarit « — Vision Amah » du layout.
  title: { absolute: "Vision Amah — Logiciels, agents IA et outils numériques" },
};

// Accueil de la maison mère : hero, outils, les 4 pôles, « Nos applications »,
// « Nos réalisations », la méthode, les derniers articles, la FAQ et l'appel
// final. Le fondateur est sur /nous, la démo CampusMarket sur sa fiche.
export default function Home() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <Hero />
      {/* Juste sous le hero, comme sur l'ancien site : les visiteurs habitués
          l'y retrouvent (choix de Vision Amah, 30/11/2026). */}
      <ToolsMarquee />
      <Poles />
      <VitrineApplications applications={vitrineAccueil} />
      <Clients />
      <Methode />
      <DerniersArticles />
      <FAQ />
      <CtaAudit />
      <Footer />
    </main>
  );
}
