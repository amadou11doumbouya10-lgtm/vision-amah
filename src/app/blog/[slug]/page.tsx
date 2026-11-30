import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts, getPost, insecables, couverture } from "@/data/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgressionLecture from "@/components/ProgressionLecture";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

// Next.js 15 : `params` est une Promise.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      images: [{ url: couverture(post).ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [couverture(post).ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <ProgressionLecture cible="#article" />

      <section className="border-b border-white/10 bg-background pb-16 pt-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
            {post.tag} ·{" "}
            {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {post.readingMinutes}&nbsp;min de lecture
          </p>
          <h1 className="mise-au-point-titre text-balance text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
            {insecables(post.title)}
          </h1>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-6">
          {/* Illustration décorative : le titre (h1) dit déjà de quoi il s'agit. */}
          <Image
            src={couverture(post).cover}
            alt=""
            width={1200}
            height={630}
            priority
            className="mb-12 h-auto w-full rounded-2xl border border-white/10"
          />
          <article id="article" className="space-y-6">
            {post.content.map((block, i) => {
              if (block.type === "heading") {
                return (
                  <h2 key={i} className="pt-4 text-2xl font-bold text-white">
                    {insecables(block.text)}
                  </h2>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={i} className="space-y-3">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed text-white/70">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                        {insecables(item)}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-balance text-base leading-relaxed text-white/70">
                  {insecables(block.text)}
                </p>
              );
            })}
          </article>

          {/* Appel à l'action commun à tous les articles : le message WhatsApp
              pré-rempli cite l'article, pour savoir d'où vient le contact. */}
          <aside className="mt-16 rounded-2xl border border-accent/30 bg-accent/[0.06] p-6 sm:p-8">
            <p className="text-lg font-semibold text-white">Besoin d&apos;un coup de main&nbsp;?</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              On regarde ensemble votre activité pendant 30 minutes, gratuitement et sans
              engagement, et on vous dit ce qui vaut la peine d&apos;être fait.
            </p>
            <a
              href={`https://wa.me/224611768552?text=${encodeURIComponent(
                `Bonjour, j'ai lu l'article « ${post.title} » et je souhaite réserver l'audit gratuit de 30 minutes.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/85"
            >
              Réserver l&apos;audit gratuit sur WhatsApp
            </a>
          </aside>

          <div className="mt-12 border-t border-white/10 pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest-plus text-accent transition hover:text-white"
            >
              <span aria-hidden="true">←</span>
              Retour au blog
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
