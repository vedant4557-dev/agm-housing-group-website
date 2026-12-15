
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
};

export const galleryImages: GalleryImage[] = [
  // ARCHITECTURE
  {
    id: "arch-1",
    category: "Architecture",
    alt: "AGM Housing exterior",
    src: "/images/brand/AGM%20-%20exterior.jpeg",
  },
  {
    id: "arch-2",
    category: "Architecture",
    alt: "AGM architectural drawings",
    src: "/images/brand/AGM%20-%20drawings%20.jpeg",
  },
  {
    id: "arch-3",
    category: "Architecture",
    alt: "AGM architectural blueprint",
    src: "/images/brand/AGM%20Architectural%20Blueprint%20Poster-2.png",
  },

  // CONSTRUCTION
  {
    id: "construction-1",
    category: "Construction",
    alt: "AGM construction architecture",
    src: "/images/construction/AGM%20-%20Architecture%20.jpeg",
  },
  {
    id: "construction-2",
    category: "Construction",
    alt: "AGM foundation work",
    src: "/images/construction/AGM%20-%20foundation%20image.jpeg",
  },
  {
    id: "construction-3",
    category: "Construction",
    alt: "AGM Mivan finish",
    src: "/images/construction/AGM%20-%20mivan%20finish%20.jpeg",
  },
  {
    id: "construction-4",
    category: "Construction",
    alt: "AGM finishing work",
    src: "/images/construction/AGM%20Finishing%20.jpeg",
  },

  // INTERIORS
  {
    id: "interior-1",
    category: "Interiors",
    alt: "AGM luxury gym interior",
    src: "/images/interiors/Luxury%20AGM%20Housing%20Gym%20Interior-1.png",
  },
  {
    id: "interior-2",
    category: "Interiors",
    alt: "AGM indoor pool lounge",
    src: "/images/interiors/Luxury%20Indoor%20Pool%20Lounge%20with%20AGM%20Branding-2.png",
  },
  {
    id: "interior-3",
    category: "Interiors",
    alt: "AGM red and white living space",
    src: "/images/interiors/Modern%20Red-and-White%20Living%20Space.png",
  },

  // LIFESTYLE
  {
    id: "lifestyle-1",
    category: "Lifestyle",
    alt: "AGM sunlit lobby",
    src: "/images/lifestyle/AGM%20Housing%20Sunlit%20Lobby%20(1).png",
  },
  {
    id: "lifestyle-2",
    category: "Lifestyle",
    alt: "Homes for a better tomorrow",
    src: "/images/lifestyle/Homes%20for%20a%20Better%20Tomorrow.png",
  },

  // PROJECTS
  {
    id: "project-1",
    category: "Projects",
    alt: "Qala Homes by AGM Housing",
    src: "/images/projects/qala/AGM%20-%20QALA.jpeg",
  },
  {
    id: "project-2",
    category: "Projects",
    alt: "Ashiana Elegance by AGM Housing",
    src: "/images/projects/elegance/AGM-%20Elegance.jpeg",
  },
];
