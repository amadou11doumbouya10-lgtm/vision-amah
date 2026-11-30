import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { metadonneesPage } from "@/lib/seo";
import { posts, insecables, couverture } from "@/data/blog";

export const metadata = metadonneesPage({
  titre: "Blog",
  description:
    "Conseils pratiques pour les commerçants et les petites entreprises de Guinée (WhatsApp Business, Google Maps, site web), et notes techniques de Vision Amah sur ses projets.",
  chemin: "/blog",
  image: "/blog/whatsapp-business-7-reglages.jpg",
});

export default function BlogIndexPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <section className="border-b border-white/10 bg-background pb-16 pt-32">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
            Blog
          </p>
          <h1 className="mise-au-point-titre text-balance text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">
            Conseils et notes techniques
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-white/70">
            Des conseils concrets pour vendre et être trouvé en ligne quand on tient un commerce,
            et les coulisses techniques de nos projets.
          </p>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div data-reveal-stagger="" className="grid gap-6">
            {posts.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group grid overflow-hidden rounded-2xl border border-white/10 transition hover:border-accent/50 hover:bg-white/[0.03] md:grid-cols-[2fr_3fr]"
              >
                {/* Illustration décorative : le titre de la carte suffit. */}
                <Image
                  src={couverture(post).cover}
                  alt=""
                  width={1200}
                  height={630}
                  priority={index === 0}
                  className="h-auto w-full border-b border-white/10 md:h-full md:border-b-0 md:border-r md:object-contain"
                />
                <div className="p-6 sm:p-8">
                  <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
                    {post.tag} · {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })} · {post.readingMinutes}&nbsp;min
                  </p>
                  <h2 className="mb-3 text-xl font-semibold text-white transition group-hover:text-accent">
                    {insecables(post.title)}
                  </h2>
                  <p className="text-sm leading-relaxed text-white/60">{insecables(post.summary)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
