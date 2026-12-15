
import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/data/blog";

export default function BlogCard({
  article
}: {
  article: BlogArticle;
}) {
  return (
    <article className="group">
      <Link href={`/blog/${article.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-agm-arch-grey">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-widest2 text-agm-grey">
            <span className="text-agm-red">
              {article.category}
            </span>
            <span>{article.readTime}</span>
          </div>

          <h3 className="font-display text-2xl md:text-3xl leading-tight mt-4 group-hover:text-agm-red transition-colors">
            {article.title}
          </h3>

          <p className="text-agm-grey text-sm leading-relaxed mt-3">
            {article.excerpt}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest2 border-b border-agm-grey-light pb-2 group-hover:border-agm-red group-hover:text-agm-red transition-colors">
            Read Article <span>→</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
