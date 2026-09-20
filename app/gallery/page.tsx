import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import SectionLabel from "@/components/SectionLabel";
import { galleryImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Architecture, interiors, construction and lifestyle photography from AGM Housing's developments in Bhubaneswar.",
};

export default function GalleryPage() {
  return (
    <section className="max-w-8xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-36">
      <SectionLabel>Gallery</SectionLabel>
      <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-14 max-w-2xl">
        Architecture, interiors and construction, in detail.
      </h1>
      <Gallery images={galleryImages} />
    </section>
  );
}
