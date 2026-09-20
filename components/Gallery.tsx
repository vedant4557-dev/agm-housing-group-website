"use client";

import { useMemo, useState } from "react";
import { GalleryImage } from "@/data/gallery";
import { galleryCategories } from "@/data/site";
import PlaceholderImage from "./PlaceholderImage";
import Lightbox from "./Lightbox";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? images : images.filter((img) => img.category === filter)),
    [filter, images]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-10">
        {["All", ...galleryCategories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`text-xs uppercase tracking-widest2 px-4 py-2 border transition-colors duration-300 ${
              filter === cat
                ? "bg-agm-red border-agm-red text-white"
                : "border-agm-grey-light text-agm-ink hover:border-agm-red"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="columns-2 md:columns-3 gap-4 space-y-4">
        {filtered.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setOpenIndex(i)}
            className="block w-full break-inside-avoid"
          >
            <PlaceholderImage alt={img.alt} className="w-full aspect-[3/4]" />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox images={filtered} index={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </div>
  );
}
