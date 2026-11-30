import type { Metadata } from "next";

export const SITE_URL = "https://visionamah.com";
const IMAGE_PAR_DEFAUT = "/og-image.jpg";

// Métadonnées complètes d'une page : sans ce helper, une page hérite du titre,
// de l'og:url et de l'image de l'accueil (défini dans layout.tsx). Canonical et
// og:url pointent toujours vers la même adresse.
export function metadonneesPage({
  titre,
  description,
  chemin,
  image = IMAGE_PAR_DEFAUT,
  type = "website",
}: {
  titre: string;
  description: string;
  chemin: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const titreComplet = `${titre} — Vision Amah`;
  return {
    title: titre,
    description,
    alternates: { canonical: chemin },
    openGraph: {
      type,
      locale: "fr_FR",
      siteName: "Vision Amah",
      title: titreComplet,
      description,
      url: chemin,
      images: [{ url: image, width: 1200, height: 630, alt: titre }],
    },
    twitter: {
      card: "summary_large_image",
      title: titreComplet,
      description,
      images: [image],
    },
  };
}
