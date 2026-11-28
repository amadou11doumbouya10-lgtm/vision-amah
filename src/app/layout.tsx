import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import AvatarAmahWidget from "@/components/AvatarAmahWidget";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { EMAIL_CONTACT, reseauxSociaux } from "@/data/socials";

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
  "Vision Amah conçoit des assistants IA, chatbots conversationnels, plateformes web et solutions cybersécurité sur-mesure, depuis Conakry pour l'Afrique francophone et l'international.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: title,
    template: "%s — Vision Amah",
  },
  description,
  keywords: [
    "Vision Amah",
    "intelligence artificielle",
    "chatbot IA",
    "développement web",
    "cybersécurité",
    "Conakry",
    "Guinée",
  ],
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
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vision Amah" }],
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
      "@type": "LocalBusiness",
      name: "Vision Amah",
      description,
      url: siteUrl,
      image: `${siteUrl}/og-image.jpg`,
      logo: `${siteUrl}/icon-512.png`,
      email: EMAIL_CONTACT,
      // Comptes officiels : aident Google à relier le site à ses réseaux.
      sameAs: reseauxSociaux.map((reseau) => reseau.href),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Conakry",
        addressCountry: "GN",
      },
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Aller au contenu
        </a>
        {children}
        <WhatsAppFloat />
        <AvatarAmahWidget />
        <Analytics />
      </body>
    </html>
  );
}
