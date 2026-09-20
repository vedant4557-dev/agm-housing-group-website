"use client";

import { useEffect, useRef, useState } from "react";
import { GalleryImage } from "@/data/gallery";
import PlaceholderImage from "./PlaceholderImage";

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
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length]);

  const image = images[current];

  return (
    <div
      className="fixed inset-0 z-[60] bg-agm-charcoal/97 flex items-center justify-center px-6"
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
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
        className="absolute top-6 right-6 text-white text-3xl leading-none"
      >
        &times;
      </button>
      <button
        aria-label="Previous image"
        onClick={prev}
        className="absolute left-2 md:left-8 text-white text-3xl px-3"
      >
        ‹
      </button>
      <div className="max-w-3xl w-full">
        <PlaceholderImage alt={image.alt} className="aspect-[4/3] w-full" />
        <p className="text-white/70 text-sm text-center mt-4 uppercase tracking-widest2">
          {image.category} — {current + 1} / {images.length}
        </p>
      </div>
      <button
        aria-label="Next image"
        onClick={next}
        className="absolute right-2 md:right-8 text-white text-3xl px-3"
      >
        ›
      </button>
    </div>
  );
}
