
import type { Metadata } from "next";
import BlogListing from "@/components/BlogListing";
import SectionLabel from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "The AGM Journal",
  description:
    "Explore insights on Bhubaneswar real estate, architecture, construction, residential living and urban development from AGM Housing.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <section className="max-w-8xl mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-24 md:pb-36">

      <div className="max-w-3xl mb-16 md:mb-24">
        <SectionLabel>The AGM Journal</SectionLabel>

        <h1 className="font-display text-5xl md:text-7xl leading-tight">
          Ideas that shape the places we call home.
        </h1>

        <p className="text-agm-grey text-lg leading-relaxed mt-7 max-w-2xl">
          Perspectives, knowledge and stories about
          Bhubaneswar, real estate, architecture,
          construction and contemporary living.
        </p>
      </div>

      <BlogListing />

    </section>
  );
}
