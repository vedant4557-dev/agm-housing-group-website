// AGM Housing — Brand Gallery
// -----------------------------------------------------------------------------
// General, company-level imagery only (not tied to any single project's
// detailed content — no floor plans, no unit interiors from a specific
// project). This powers the homepage gallery preview and the full /gallery
// page. Swap each placeholder for a real photo once supplied — see
// /public/images/README.md.

export type GalleryCategory = "Architecture" | "Interiors" | "Construction" | "Lifestyle" | "Projects";

export type GalleryImage = {
  id: string;
  category: GalleryCategory;
  alt: string;
};

export const galleryImages: GalleryImage[] = [
  { id: "agm-arch-1", category: "Architecture", alt: "AGM Housing — architectural facade study" },
  { id: "agm-arch-2", category: "Architecture", alt: "AGM Housing — building massing and elevation" },
  { id: "agm-construction-1", category: "Construction", alt: "AGM Housing — construction in progress" },
  { id: "agm-construction-2", category: "Construction", alt: "AGM Housing — structural formwork" },
  { id: "agm-interior-1", category: "Interiors", alt: "AGM Housing — interior finish reference" },
  { id: "agm-interior-2", category: "Interiors", alt: "AGM Housing — interior material detail" },
  { id: "agm-lifestyle-1", category: "Lifestyle", alt: "AGM Housing — lifestyle and amenity view" },
  { id: "agm-lifestyle-2", category: "Lifestyle", alt: "AGM Housing — everyday living moment" },
  { id: "agm-projects-1", category: "Projects", alt: "AGM Housing — project overview photograph" },
];
