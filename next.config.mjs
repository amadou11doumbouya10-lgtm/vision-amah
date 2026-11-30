/** @type {import('next').NextConfig} */

// Widget Avatar Amah : chargé en iframe et sollicité par le warm-up.
const AVATAR_AMAH_ORIGIN = "https://legendary-selkie-d298b7.netlify.app";

// En production, Vercel Analytics sert son script et son beacon en same-origin
// (/_vercel/insights/*). Le domaine ci-dessous ne sert qu'au script de debug
// utilisé sur les déploiements de préversion.
const VERCEL_ANALYTICS_ORIGIN = "https://va.vercel-scripts.com";

// `next dev` exécute son code via eval() : sans 'unsafe-eval', la page ne
// s'hydrate pas en local et les éléments animés au défilement restent cachés.
// La production n'en a pas besoin et garde la politique stricte.
const DEV_EVAL = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline' est nécessaire : Next.js App Router injecte des scripts inline
  // pour l'hydratation, et le JSON-LD est lui aussi inline. S'en passer imposerait
  // un middleware à nonce, qui rendrait chaque page dynamique — coûteux pour un
  // site statique. La directive bloque malgré tout tout script d'origine externe.
  `script-src 'self' 'unsafe-inline'${DEV_EVAL} ${VERCEL_ANALYTICS_ORIGIN}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self' https://formspree.io ${AVATAR_AMAH_ORIGIN} ${VERCEL_ANALYTICS_ORIGIN}`,
  `frame-src ${AVATAR_AMAH_ORIGIN}`,
  // Empêche l'inclusion du site dans une iframe tierce (clickjacking, hameçonnage
  // par usurpation de marque). C'est l'équivalent moderne de X-Frame-Options.
  "frame-ancestors 'none'",
  "form-action 'self' https://formspree.io",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

// Refonte de novembre 2026 : aucune adresse déjà en ligne ne doit renvoyer une
// 404. Ces tables doivent rester alignées sur src/data/solutions.ts
// (anciensServices) et src/data/projects.ts (slugs, type « client »).
const ANCRE_PAR_SERVICE = {
  "automatisation-ia": "automatisation",
  chatbots: "automatisation",
  "plateformes-web": "sites-boutiques",
  ecommerce: "sites-boutiques",
  "logiciels-metier": "logiciels-metier",
  cybersecurite: "logiciels-metier",
  "maintenance-sites": "logiciels-metier",
  "infographie-design": "design-visibilite",
  "marketing-digital": "design-visibilite",
};
// Projets clients (et projets d'avant Vision Amah) : section de /realisations.
const PROJETS_REALISATIONS = ["mecef-et-fils", "slameurs-de-la-nation", "vertex-shop", "transport-agency"];
// Produits : même slug sous /produits.
const PRODUITS = ["campusmarket", "theamah", "amah-agent", "avatar-amah", "generateur-cours", "cyber-content-generator", "prospection"];

function redirections() {
  const permanent = true;
  return [
    ...Object.entries(ANCRE_PAR_SERVICE).map(([slug, ancre]) => ({
      source: `/services/${slug}`,
      destination: `/solutions#${ancre}`,
      permanent,
    })),
    ...PROJETS_REALISATIONS.map((slug) => ({ source: `/projets/${slug}`, destination: `/realisations#${slug}`, permanent })),
    ...PRODUITS.map((slug) => ({ source: `/projets/${slug}`, destination: `/produits/${slug}`, permanent })),
    // L'ancienne démo TicketFlow est remplacée par la plateforme des Slameurs.
    { source: "/projets/ticketing-platform", destination: "/produits/plateforme-slameurs", permanent },
    { source: "/portfolio", destination: "/nous", permanent },
    // Filets de sécurité pour toute autre ancienne adresse. Ne jamais ranger de
    // fichiers dans public/services ni public/projets : ils seraient redirigés.
    { source: "/services/:chemin*", destination: "/solutions", permanent },
    { source: "/projets/:chemin*", destination: "/produits", permanent },
  ];
}

const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Évite d'annoncer la stack technique dans chaque réponse HTTP.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return redirections();
  },
};

export default nextConfig;
