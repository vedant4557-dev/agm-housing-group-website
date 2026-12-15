
import Hero from "@/components/Hero";
import ShortIntro from "@/components/ShortIntro";
import ProjectGrid from "@/components/ProjectGrid";
import IntroSection from "@/components/IntroSection";
import ApproachSection from "@/components/ApproachSection";
import ConstructionSection from "@/components/ConstructionSection";
import GallerySection from "@/components/GallerySection";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";
import BlogSection from "@/components/BlogSection";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: site.name,
    areaServed: "Bhubaneswar, Odisha, India",
    url: "https://www.agmhousing.com",
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Short AGM introduction */}
      <ShortIntro />

      {/* 3. Our Projects */}
      <Reveal>
        <ProjectGrid />
      </Reveal>

      {/* 4. About AGM */}
      <Reveal>
        <IntroSection />
      </Reveal>

      {/* 5. Our Approach */}
      <Reveal>
        <ApproachSection />
      </Reveal>

      {/* 6. Construction & Quality */}
      <Reveal>
        <ConstructionSection />
      </Reveal>

      {/* 7. Gallery / visual brand section */}
      <Reveal>
        <GallerySection />
      </Reveal>
      {/* 8. AGM Journal / Blog */}
      <Reveal>
         <BlogSection />
      </Reveal>

      {/* 9. Contact / book a site visit */}
      <CTASection />

      {/* 10. Footer is rendered globally in app/layout.tsx */}
    </>
  );
}
