import Link from "next/link";
import { galleryImages } from "@/data/gallery";
import Gallery from "./Gallery";
import SectionLabel from "./SectionLabel";

export default function GallerySection() {
  return (
    <section className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
        <div>
          <SectionLabel>Gallery</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
            Architecture. Interiors. Construction.
          </h2>
        </div>
        <Link
          href="/gallery"
          className="text-sm uppercase tracking-widest2 border-b border-agm-red pb-1"
        >
          View Full Gallery →
        </Link>
      </div>
      <Gallery images={galleryImages.slice(0, 6)} />
    </section>
  );
}
