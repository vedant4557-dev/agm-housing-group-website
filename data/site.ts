import { PLACEHOLDER_NOTE } from "./projects";

export const site = {
  name: "AGM Housing Group",
  shortName: "AGM Housing",
  city: "Bhubaneswar, Odisha",
  phone: PLACEHOLDER_NOTE,
  whatsapp: PLACEHOLDER_NOTE,
  email: PLACEHOLDER_NOTE,
  address: PLACEHOLDER_NOTE,
  social: {
    instagram: PLACEHOLDER_NOTE,
    facebook: PLACEHOLDER_NOTE,
    linkedin: PLACEHOLDER_NOTE,
    youtube: PLACEHOLDER_NOTE,
  },
};

export const navLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/about" },
  { label: "Our Approach", href: "/about#approach" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const founder = {
  name: "CA Binod Kumar Agrawal",
  role: "Founder — AGM Housing Group",
  headline: "Building with purpose. Creating with responsibility.",
  bio: "CA Binod Kumar Agrawal is the founder of AGM Housing Group. His professional journey and understanding of business, finance and execution have shaped AGM Housing's approach to real estate and residential development.",
  quote:
    "A home is more than a structure. It is a space where lives, memories and futures are built.",
  quoteAttributed: false, // set true only once the founder has personally approved this attribution
};

export const approachPillars = [
  {
    title: "Design",
    copy: "Architecture that balances aesthetics with everyday functionality.",
  },
  {
    title: "Quality",
    copy: "Attention to materials, workmanship and execution.",
  },
  {
    title: "Location",
    copy: "Projects selected around connectivity, infrastructure and long-term potential.",
  },
  {
    title: "Trust",
    copy: "Clear communication and responsible execution throughout the customer journey.",
  },
];

export const philosophyPrinciples = [
  "Quality",
  "Integrity",
  "Thoughtful Design",
  "Responsible Development",
  "Long-Term Value",
];

// Trust / social proof — only real, verified figures should ever appear here.
// Every entry below is an explicit placeholder until AGM confirms the number.
export const trustStats = [
  { label: "Years in Bhubaneswar", value: PLACEHOLDER_NOTE },
  { label: "Homes Delivered", value: PLACEHOLDER_NOTE },
  { label: "Active Developments", value: PLACEHOLDER_NOTE },
];

export const galleryCategories = [
  "Architecture",
  "Interiors",
  "Construction",
  "Lifestyle",
  "Projects",
] as const;
