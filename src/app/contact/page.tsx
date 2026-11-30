import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import ContactForm from "@/components/ContactForm";
import { EMAIL_CONTACT, reseauxSociaux } from "@/data/socials";
import { metadonneesPage } from "@/lib/seo";

export const metadata = metadonneesPage({
  titre: "Contact",
  description:
    "Réservez votre audit gratuit de 30 minutes avec Vision Amah : formulaire, WhatsApp ou email. Réponse sous 24 h, devis à prix fixe sous 48 h.",
  chemin: "/contact",
});

const WHATSAPP_NUMERO = "224611768552";

function lienWhatsApp(message: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(message)}`;
}

export default function ContactPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage
        large
        libelle="Contact"
        titre="Parlons de votre projet"
        chapeau="Audit gratuit de 30 minutes, sans engagement. Réponse sous 24 h, devis à prix fixe sous 48 h."
      />
      <section aria-label="Nous contacter" className="bg-background py-16">
        <div data-reveal-stagger="" className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div id="formulaire" className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-semibold">Réserver mon audit gratuit</h2>
            <ContactForm />
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 p-6">
              <h2 className="text-lg font-semibold">Sur WhatsApp</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Le plus rapide. Indiquez le jour et le moment qui vous arrangent : on confirme le créneau en réponse.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={lienWhatsApp("Bonjour, je souhaite réserver l'audit gratuit de 30 minutes. Créneau qui m'arrange : ")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
                >
                  Réserver un créneau
                </a>
                <a
                  href={lienWhatsApp("Bonjour, j'ai une question pour Vision Amah : ")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Poser une question
                </a>
              </div>
              <p className="mt-4 text-sm text-white/60">+224 611 76 85 52</p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6">
              <h2 className="text-lg font-semibold">Par email</h2>
              <a href={`mailto:${EMAIL_CONTACT}`} className="mt-2 inline-block text-sm text-accent hover:underline">
                {EMAIL_CONTACT}
              </a>
              <h2 className="mt-6 text-lg font-semibold">Où nous trouver</h2>
              <p className="mt-2 text-sm text-white/60">Conakry, Guinée.</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {reseauxSociaux.map((r) => (
                  <li key={r.nom}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">
                      {r.nom}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
