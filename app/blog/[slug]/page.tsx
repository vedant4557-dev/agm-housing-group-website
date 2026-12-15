
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  blogArticles,
  getBlogBySlug
} from "@/data/blog";
import SectionLabel from "@/components/SectionLabel";

type Props = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getBlogBySlug(params.slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
      publishedTime: new Date(article.publishedAt).toISOString(),
    },
  };
}

export default function BlogArticlePage({ params }: Props) {
  const article = getBlogBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="pt-32 md:pt-40 pb-24">

      <div className="max-w-4xl mx-auto px-6 md:px-10">

        <Link
          href="/blog"
          className="text-xs uppercase tracking-widest2 hover:text-agm-red"
        >
          ← Back to Journal
        </Link>

        <div className="mt-12">
          <SectionLabel>{article.category}</SectionLabel>

          <h1 className="font-display text-4xl md:text-6xl leading-tight mt-5">
            {article.title}
          </h1>

          <p className="text-agm-grey text-lg mt-6 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap gap-5 text-xs uppercase tracking-widest2 text-agm-grey mt-8 pb-8 border-b border-agm-grey-light">
            <span>{article.author}</span>
            <span>
              {new Date(article.publishedAt).toLocaleDateString(
                "en-IN",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC"
                }
              )}
            </span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </div>

      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] mt-12 bg-agm-arch-grey">
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-10 mt-16 md:mt-24">

        <div className="space-y-12">
          {article.content.map((section, index) => (
            <section key={index}>
              {section.heading && (
                <h2 className="font-display text-3xl md:text-4xl mb-6">
                  {section.heading}
                </h2>
              )}

              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-agm-ink/80 text-base md:text-lg leading-[1.9] mb-5"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-20 pt-10 border-t border-agm-grey-light">
          <SectionLabel>AGM Housing</SectionLabel>

          <h2 className="font-display text-3xl md:text-4xl">
            Building with purpose. Creating with responsibility.
          </h2>

          <Link
            href="/contact"
            className="inline-block mt-7 border border-agm-charcoal px-6 py-4 text-xs uppercase tracking-widest2 hover:bg-agm-red hover:text-white hover:border-agm-red transition-colors"
          >
            Connect With Us →
          </Link>
        </div>
      </div>
    </article>
  );
}
