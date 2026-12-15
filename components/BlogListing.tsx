
"use client";

import { useState } from "react";
import {
  blogArticles,
  blogCategories
} from "@/data/blog";
import BlogCard from "./BlogCard";

export default function BlogListing() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredArticles =
    activeCategory === "All"
      ? blogArticles
      : blogArticles.filter(
          (article) =>
            article.category === activeCategory
        );

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-14">
        {blogCategories.map((category) => (
          <button
            key={category}
            onClick={() =>
              setActiveCategory(category)
            }
            className={`px-4 py-2 text-xs uppercase tracking-widest2 border transition-colors ${
              activeCategory === category
                ? "bg-agm-red border-agm-red text-white"
                : "border-agm-grey-light text-agm-charcoal hover:border-agm-red hover:text-agm-red"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-x-10 gap-y-16">
          {filteredArticles.map((article) => (
            <BlogCard
              key={article.slug}
              article={article}
            />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-agm-grey">
          No articles in this category yet.
        </p>
      )}
    </div>
  );
}
