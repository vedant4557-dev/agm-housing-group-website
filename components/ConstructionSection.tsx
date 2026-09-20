import Link from "next/link";
import PlaceholderImage from "./PlaceholderImage";
import SectionLabel from "./SectionLabel";

export default function ConstructionSection() {
  return (
    <section className="bg-agm-off py-24 md:py-36">
      <div className="max-w-8xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-14">
          <SectionLabel>Construction &amp; Quality</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
            Built with intention.
          </h2>
          <p className="text-agm-ink/80 text-lg leading-relaxed">
            AGM doesn&rsquo;t simply market buildings. AGM builds them —
            structure, formwork and finish, considered at every stage.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <PlaceholderImage alt="Structural work in progress" className="aspect-square" />
          <PlaceholderImage alt="Formwork detail" className="aspect-square" />
          <PlaceholderImage alt="Materials on site" className="aspect-square" />
          <PlaceholderImage alt="Finished architectural detail" className="aspect-square" />
        </div>

        <Link
          href="/about#approach"
          className="inline-flex items-center gap-2 mt-12 text-sm uppercase tracking-widest2 border-b border-agm-red pb-1 hover:gap-3 transition-all duration-300"
        >
          Our Approach →
        </Link>
      </div>
    </section>
  );
}
