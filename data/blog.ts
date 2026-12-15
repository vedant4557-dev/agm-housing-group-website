
export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  publishedAt: string;
  readTime: string;
  author: string;
  featured?: boolean;
  content: {
    heading?: string;
    paragraphs: string[];
  }[];
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "bhubaneswar-real-estate-growth",
    title: "Bhubaneswar: A City Building Towards Its Future",
    excerpt:
      "Understanding the infrastructure, urban development and changing residential landscape shaping Bhubaneswar.",
    category: "Bhubaneswar",
    image: "/images/blog/bhubaneswar.jpg",
    publishedAt: "2026-12-15",
    readTime: "5 min read",
    author: "AGM Housing Editorial",
    featured: true,
    content: [
      {
        heading: "A city in transition",
        paragraphs: [
          "Bhubaneswar is evolving beyond its identity as an administrative capital. Its changing infrastructure, expanding residential areas and growing economic activity are influencing how people experience the city.",
          "As the city develops, residential planning and connectivity become increasingly important considerations for homebuyers."
        ]
      },
      {
        heading: "Infrastructure and connectivity",
        paragraphs: [
          "Road networks, public infrastructure, educational institutions and healthcare facilities all contribute to the attractiveness of a residential location.",
          "Understanding these developments helps homebuyers evaluate the long-term suitability of a neighbourhood."
        ]
      },
      {
        heading: "The future of residential living",
        paragraphs: [
          "Modern residential developments must balance thoughtful architecture, functionality, quality and lifestyle requirements.",
          "At AGM Housing, we believe that the future of residential development lies in creating spaces that respond to how people want to live."
        ]
      }
    ]
  },

  {
    slug: "understanding-mivan-construction",
    title: "Understanding Mivan Construction Technology",
    excerpt:
      "A closer look at aluminium formwork, construction efficiency and its role in modern residential buildings.",
    category: "Construction",
    image: "/images/blog/construction.jpg",
    publishedAt: "2026-12-15",
    readTime: "6 min read",
    author: "AGM Housing Editorial",
    content: [
      {
        heading: "What is Mivan construction?",
        paragraphs: [
          "Mivan is a construction system that uses aluminium formwork to cast structural elements such as walls and slabs in concrete.",
          "It is used in projects where repetitive layouts and construction efficiency make the system suitable."
        ]
      },
      {
        heading: "Understanding its advantages",
        paragraphs: [
          "The system can support faster construction cycles, consistent dimensions and reduced dependence on conventional brickwork for certain structural layouts.",
          "However, proper structural design, supervision, concrete quality and workmanship remain essential."
        ]
      }
    ]
  },

  {
    slug: "importance-of-residential-architecture",
    title: "Why Thoughtful Architecture Matters in Residential Living",
    excerpt:
      "How space planning, natural light and functionality influence the everyday experience of a home.",
    category: "Architecture",
    image: "/images/blog/architecture.jpg",
    publishedAt: "2026-12-15",
    readTime: "4 min read",
    author: "AGM Housing Editorial",
    content: [
      {
        heading: "Beyond the appearance of a building",
        paragraphs: [
          "Good residential architecture is about more than an impressive exterior. It should improve how residents use and experience their homes.",
          "Space planning, ventilation, natural light and functional layouts are important considerations."
        ]
      },
      {
        heading: "Designing for everyday life",
        paragraphs: [
          "A thoughtfully planned home considers privacy, movement, storage and the needs of different family members."
        ]
      }
    ]
  },

  {
    slug: "modern-residential-lifestyle",
    title: "The Evolution of Modern Residential Living",
    excerpt:
      "Exploring how amenities, community spaces and thoughtful planning are changing residential expectations.",
    category: "Lifestyle",
    image: "/images/blog/lifestyle.jpg",
    publishedAt: "2026-12-15",
    readTime: "5 min read",
    author: "AGM Housing Editorial",
    content: [
      {
        heading: "Homes and communities",
        paragraphs: [
          "Residential living increasingly involves more than the individual apartment. Shared spaces and community facilities can contribute to the overall living experience."
        ]
      },
      {
        heading: "A more considered lifestyle",
        paragraphs: [
          "The most useful amenities are those that residents can comfortably integrate into their everyday routines."
        ]
      }
    ]
  }
];

export const blogCategories = [
  "All",
  "Bhubaneswar",
  "Real Estate",
  "Construction",
  "Architecture",
  "Lifestyle",
  "AGM Updates"
];

export function getBlogBySlug(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}
