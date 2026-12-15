
import Link from "next/link";
import { blogArticles } from "@/data/blog";
import BlogCard from "./BlogCard";
import SectionLabel from "./SectionLabel";

export default function BlogSection() {
  const latestArticles = [...blogArticles]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime()
    )
    .slice(0, 3);

  return (
    <section
      id="journal"
      className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-20">
        <div className="max-w-2xl">
          <SectionLabel>The AGM Journal</SectionLabel>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
            Perspectives on places, spaces and what comes next.
          </h2>

          <p className="text-agm-grey mt-5 leading-relaxed max-w-xl">
            Insights into Bhubaneswar, real estate, architecture,
            construction and the evolving idea of modern living.
          </p>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-3 text-xs uppercase tracking-widest2 border-b border-agm-charcoal pb-2 hover:text-agm-red hover:border-agm-red transition-colors whitespace-nowrap"
        >
          Explore All Articles <span>→</span>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {latestArticles.map((article) => (
          <BlogCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
