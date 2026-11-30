import ContactForm from "./ContactForm";

const WHATSAPP = `https://wa.me/224611768552?text=${encodeURIComponent(
  "Bonjour, je souhaite réserver l'audit gratuit de 30 minutes avec Vision Amah.",
)}`;

// Appel final de l'accueil : remplace l'ancienne section Contact (vidéo en fond,
// plus lourde). L'ancre #contact garde les anciens liens valides.
export default function CtaAudit() {
  return (
    <section id="contact" aria-labelledby="cta-titre" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-background py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-[56rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(var(--accent)/0.16),transparent)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center" data-reveal-stagger="">
        <div>
          <h2 id="cta-titre" className="text-balance text-3xl font-bold uppercase sm:text-5xl">
            30 minutes pour voir ce qu&apos;on peut automatiser
          </h2>
          <p className="mt-5 text-lg text-white/70">Audit gratuit, sans engagement. Devis à prix fixe sous 48 h.</p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Écrire sur WhatsApp
          </a>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
