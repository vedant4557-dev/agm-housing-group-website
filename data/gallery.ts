
export type GalleryCategory =
  | "Architecture"
  | "Interiors"
  | "Construction"
  | "Lifestyle"
  | "Projects";

export type GalleryImage = {
  id: string;
  category: GalleryCategory;
  alt: string;
  src: string;
  aspectRatio: string;
  fit?: "cover" | "contain";
};

export const galleryImages: GalleryImage[] = [
  // ARCHITECTURE
  {
    id: "arch-1",
    category: "Architecture",
    alt: "AGM Housing exterior",
    src: "/images/brand/AGM%20-%20exterior.jpeg",
    aspectRatio: "1122 / 1402",
    fit: "cover",
  },
  {
    id: "arch-2",
    category: "Architecture",
    alt: "AGM architectural drawings",
    src: "/images/brand/AGM%20-%20drawings%20.jpeg",
    aspectRatio: "1199 / 1312",
    fit: "contain",
  },
  {
    id: "arch-3",
    category: "Architecture",
    alt: "AGM architectural blueprint",
    src: "/images/brand/AGM%20Architectural%20Blueprint%20Poster-2.png",
    aspectRatio: "1122 / 1402",
    fit: "contain",
  },

  // CONSTRUCTION
  {
    id: "construction-1",
    category: "Construction",
    alt: "AGM construction architecture",
    src: "/images/construction/AGM%20-%20Architecture%20.jpeg",
    aspectRatio: "1199 / 1312",
    fit: "cover",
  },
  {
    id: "construction-2",
    category: "Construction",
    alt: "AGM foundation work",
    src: "/images/construction/AGM%20-%20foundation%20image.jpeg",
    aspectRatio: "1199 / 1312",
    fit: "cover",
  },
  {
    id: "construction-3",
    category: "Construction",
    alt: "AGM Mivan finish",
    src: "/images/construction/AGM%20-%20mivan%20finish%20.jpeg",
    aspectRatio: "1199 / 1312",
    fit: "cover",
  },
  {
    id: "construction-4",
    category: "Construction",
    alt: "AGM finishing work",
    src: "/images/construction/AGM%20Finishing%20.jpeg",
    aspectRatio: "1199 / 1312",
    fit: "cover",
  },

  // INTERIORS
  {
    id: "interior-1",
    category: "Interiors",
    alt: "AGM luxury gym interior",
    src: "/images/interiors/Luxury%20AGM%20Housing%20Gym%20Interior-1.png",
    aspectRatio: "1672 / 941",
    fit: "cover",
  },
  {
    id: "interior-2",
    category: "Interiors",
    alt: "AGM indoor pool lounge",
    src: "/images/interiors/Luxury%20Indoor%20Pool%20Lounge%20with%20AGM%20Branding-2.png",
    aspectRatio: "1672 / 941",
    fit: "cover",
  },
  {
    id: "interior-3",
    category: "Interiors",
    alt: "AGM red and white living space",
    src: "/images/interiors/Modern%20Red-and-White%20Living%20Space.png",
    aspectRatio: "1536 / 1024",
    fit: "cover",
  },

  // LIFESTYLE
  {
    id: "lifestyle-1",
    category: "Lifestyle",
    alt: "AGM sunlit lobby",
    src: "/images/lifestyle/AGM%20Housing%20Sunlit%20Lobby%20(1).png",
    aspectRatio: "1535 / 1024",
    fit: "cover",
  },
  {
    id: "lifestyle-2",
    category: "Lifestyle",
    alt: "Homes for a better tomorrow",
    src: "/images/lifestyle/Homes%20for%20a%20Better%20Tomorrow.png",
    aspectRatio: "1122 / 1402",
    fit: "contain",
  },

  // PROJECTS
  {
    id: "project-1",
    category: "Projects",
    alt: "Qala Homes by AGM Housing",
    src: "/images/projects/qala/AGM%20-%20QALA.jpeg",
    aspectRatio: "1284 / 999",
    fit: "cover",
  },
  {
    id: "project-2",
    category: "Projects",
    alt: "Ashiana Elegance by AGM Housing",
    src: "/images/projects/elegance/AGM-%20Elegance.jpeg",
    aspectRatio: "1194 / 929",
    fit: "cover",
  },
];
