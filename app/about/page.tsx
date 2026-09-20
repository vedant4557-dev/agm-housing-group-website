import type { Metadata } from "next";
import IntroSection from "@/components/IntroSection";
import ApproachSection from "@/components/ApproachSection";
import ConstructionSection from "@/components/ConstructionSection";
import FounderSection from "@/components/FounderSection";
import PhilosophySection from "@/components/PhilosophySection";
import LocationSection from "@/components/LocationSection";
import TrustSection from "@/components/TrustSection";
import ProjectGrid from "@/components/ProjectGrid";
import PlaceholderImage from "@/components/PlaceholderImage";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of AGM Housing Group — a Bhubaneswar-based developer building thoughtfully designed residential spaces for the long term.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden mt-20">
        <PlaceholderImage
          alt="AGM Housing — company story hero image"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-agm-charcoal/60" />
        <div className="relative z-10 h-full max-w-8xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-16 text-white">
          <p className="eyebrow text-white/90 mb-4">
            <span className="signature-line" aria-hidden="true" />
            About AGM Housing
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-tight max-w-2xl">
            A developer building a long-term institution.
          </h1>
        </div>
      </section>

      <Reveal>
        <IntroSection />
      </Reveal>

      <Reveal>
        <FounderSection />
      </Reveal>

      <PhilosophySection />

      <div id="approach">
        <Reveal>
          <ApproachSection />
        </Reveal>
      </div>

      <Reveal>
        <ConstructionSection />
      </Reveal>

      <Reveal>
        <LocationSection />
      </Reveal>

      <Reveal>
        <TrustSection />
      </Reveal>

      <Reveal>
        <ProjectGrid />
      </Reveal>

      <section className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36">
        <SectionLabel>The Future</SectionLabel>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight max-w-2xl">
          Where AGM Housing is going next.
        </h2>
        <p className="text-agm-ink/80 text-lg leading-relaxed mt-6 max-w-xl">
          AGM Housing is building with a long horizon — one development at a
          time, each considered on its own terms, each contributing to a
          growing body of work in Bhubaneswar.
        </p>
      </section>
    </>
  );
}
