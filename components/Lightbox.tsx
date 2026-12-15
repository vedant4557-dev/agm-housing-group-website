
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/data/gallery";

export default function Lightbox({
  images,
  index,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(index);
  const touchStartX = useRef<number | null>(null);

  const next = () => setCurrent((c) => (c + 1) % images.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + images.length) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  const image = images[current];

  return (
    <div
      className="fixed inset-0 z-[60] bg-agm-charcoal/97 flex items-center justify-center px-6"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;

        const delta = e.changedTouches[0].clientX - touchStartX.current;

        if (delta > 50) prev();
        if (delta < -50) next();

        touchStartX.current = null;
      }}
    >
      <button
        aria-label="Close gallery"
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-3xl"
      >
        &times;
      </button>

      <button
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-2 md:left-8 text-white text-3xl px-3"
      >
        ‹
      </button>

      <div
        className="max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="90vw"
            className="object-contain"
            priority
          />
        </div>

        <p className="text-white/70 text-sm text-center mt-4 uppercase tracking-widest2">
          {image.category} — {current + 1} / {images.length}
        </p>
      </div>

      <button
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-2 md:right-8 text-white text-3xl px-3"
      >
        ›
      </button>
    </div>
  );
}
