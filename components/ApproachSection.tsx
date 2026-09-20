import { approachPillars } from "@/data/site";
import SectionLabel from "./SectionLabel";

export default function ApproachSection() {
  return (
    <section id="approach" className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36">
      <div className="max-w-2xl mb-14 md:mb-20">
        <SectionLabel>Our Approach</SectionLabel>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
          More than a home. A considered way of living.
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
        {approachPillars.map((pillar) => (
          <div key={pillar.title} className="border-t-2 border-agm-red pt-6">
            <h3 className="font-display text-2xl mb-3">{pillar.title}</h3>
            <p className="text-agm-ink/75 leading-relaxed">{pillar.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
