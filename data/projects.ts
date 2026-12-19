// AGM Housing — Project Directory
// -----------------------------------------------------------------------------
// AGM Housing is a developer portfolio / master-brand site. Each project has
// its own dedicated website where full detail (floor plans, amenities,
// pricing, RERA, galleries) lives — this site only ever introduces a project
// and sends the visitor there. Do not add floor plans, specs, or galleries
// here; add a new project by adding an entry below.

export const PLACEHOLDER_NOTE = "[TO BE PROVIDED]";

export type Project = {
  name: string;
  location: string;
  category: string;
  image: string; // path under /public/images/projects/ once real photography is supplied
  url: string;
  external: boolean;
};

export const projects: Project[] = [
  {
    name: "QALA",
    location: "Bhubaneswar",
    category: "Premium Residential",
    image: "/images/projects/qala/AGM%20-%20QALA.jpeg",
    url: "https://qala.homes/",
    external: true,
  },
  {
    name: "ELEGANCE",
    location: "Bhubaneswar",
    category: "Residential",
    image: "/images/projects/elegance/AGM-%20Elegance.jpeg",
    url: "https://www.ashianahomes.com/projects/ashiana-elegance",
    external: true,
  },
];
