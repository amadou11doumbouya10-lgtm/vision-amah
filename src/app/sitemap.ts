import type { MetadataRoute } from "next";
import { produitsAvecFiche } from "@/data/projects";
import { posts } from "@/data/blog";
import { SITE_URL } from "@/lib/seo";

// Uniquement les adresses actuelles : les anciennes (/services, /projets,
// /portfolio) redirigent et ne doivent plus y figurer.
export default function sitemap(): MetadataRoute.Sitemap {
  const maintenant = new Date();
  const pages: { chemin: string; priority: number }[] = [
    { chemin: "", priority: 1 },
    { chemin: "/solutions", priority: 0.9 },
    { chemin: "/produits", priority: 0.9 },
    { chemin: "/realisations", priority: 0.8 },
    { chemin: "/labo", priority: 0.7 },
    { chemin: "/ressources", priority: 0.7 },
    { chemin: "/blog", priority: 0.6 },
    { chemin: "/nous", priority: 0.7 },
    { chemin: "/contact", priority: 0.8 },
    { chemin: "/liens", priority: 0.4 },
  ];

  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p.chemin}`, lastModified: maintenant, priority: p.priority })),
    ...produitsAvecFiche.map((p) => ({
      url: `${SITE_URL}/produits/${p.slug}`,
      lastModified: maintenant,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      priority: 0.6,
    })),
  ];
}
