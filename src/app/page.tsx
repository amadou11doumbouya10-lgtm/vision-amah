import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Poles from "@/components/Poles";
import ProduitsPhares from "@/components/ProduitsPhares";
import Clients from "@/components/Clients";
import Methode from "@/components/Methode";
import DerniersArticles from "@/components/DerniersArticles";
import ToolsMarquee from "@/components/ToolsMarquee";
import FAQ from "@/components/FAQ";
import CtaAudit from "@/components/CtaAudit";
import Footer from "@/components/Footer";

// Accueil de la maison mère : hero, les 4 pôles, les produits phares, les
// clients, la méthode, les derniers articles, les outils, la FAQ et l'appel
// final. Le fondateur est sur /nous, la démo CampusMarket sur sa fiche.
export default function Home() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <Hero />
      <Poles />
      <ProduitsPhares />
      <Clients />
      <Methode />
      <DerniersArticles />
      <ToolsMarquee />
      <FAQ />
      <CtaAudit />
      <Footer />
    </main>
  );
}
