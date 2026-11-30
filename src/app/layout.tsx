import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import AvatarAmahWidget from "@/components/AvatarAmahWidget";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MouvementVision from "@/components/MouvementVision";
import { EMAIL_CONTACT, reseauxSociaux } from "@/data/socials";
import { fondateur } from "@/data/fondateur";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = "https://visionamah.com";
const title = "Vision Amah — Solutions informatiques & IA";
const description =
  "Vision Amah conçoit des logiciels, des agents IA et des outils numériques pour les entreprises guinéennes, depuis Conakry.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Pas de canonical ici : chaque page déclare la sienne (lib/seo.ts), sinon
  // elle hériterait de « / » et passerait pour une copie de l'accueil.
  title: {
    default: title,
    template: "%s — Vision Amah",
  },
  description,
  manifest: "/manifest.webmanifest",
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Vision Amah",
    title,
    description,
    images: [
      { url: "/og-image.jpg", width: 1200, height: 630, alt: "Vision Amah" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#060a14",
};

// Posé avant le premier rendu, sur le conteneur #vision (pas sur <html> : React 19
// réécrit les attributs de <html> à l'hydratation). Les éléments à faire
// apparaître ne sont cachés que si JavaScript tourne ; si le moteur de mouvement
// n'a pas démarré au bout de 4 s (réseau très lent, erreur), tout s'affiche.
const SCRIPT_MOUVEMENT = `var r=document.currentScript.parentElement;r.classList.add("js");setTimeout(function(){if(!r.dataset.mouvement)r.classList.remove("js")},4000);`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Vision Amah",
      alternateName: "VisionAmah",
      url: siteUrl,
    },
    {
      "@type": "Organization",
      name: "Vision Amah",
      description,
      url: siteUrl,
      logo: `${siteUrl}/icon-512.png`,
      image: `${siteUrl}/og-image.jpg`,
      email: EMAIL_CONTACT,
      telephone: "+224611768552",
      foundingDate: "2025",
      founder: { "@type": "Person", name: fondateur.nom },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Conakry",
        addressCountry: "GN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+224611768552",
        email: EMAIL_CONTACT,
        contactType: "customer service",
        availableLanguage: "French",
      },
      // Comptes officiels et GitHub : aident Google à relier le site à ses profils.
      sameAs: [
        ...reseauxSociaux.map((reseau) => reseau.href),
        fondateur.github,
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-white`}
      >
        <script
          type="application/ld+json"
          // JSON.stringify n'échappe pas `</script>` : les données sont statiques
          // aujourd'hui, mais échapper `<` évite qu'une valeur dynamique ajoutée
          // plus tard puisse fermer la balise et injecter du script.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {/* suppressHydrationWarning : la classe « js » est ajoutée avant l'hydratation. */}
        <div id="vision" suppressHydrationWarning>
          <script dangerouslySetInnerHTML={{ __html: SCRIPT_MOUVEMENT }} />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Aller au contenu
          </a>
          {children}
          <WhatsAppFloat />
          <AvatarAmahWidget />
          <MouvementVision />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
