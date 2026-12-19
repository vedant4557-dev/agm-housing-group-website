
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/data/gallery";
import { galleryCategories } from "@/data/site";
import Lightbox from "./Lightbox";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? images
        : images.filter((img) => img.category === filter),
    [filter, images]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-10">
        {["All", ...galleryCategories].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              setOpenIndex(null);
            }}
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
            className="block w-full break-inside-avoid text-left"
          >
            <div
              className="relative w-full overflow-hidden bg-agm-off"
              style={{ aspectRatio: img.aspectRatio }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className={`transition-transform duration-500 hover:scale-105 ${
                  img.fit === "contain"
                    ? "object-contain p-2"
                    : "object-cover object-center"
                 }`}
             />
            </div>

            <p className="text-xs uppercase tracking-widest mt-3 text-agm-ink/60">
              {img.alt}
            </p>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={filtered}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
