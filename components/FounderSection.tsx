import { founder } from "@/data/site";
import PlaceholderImage from "./PlaceholderImage";
import SectionLabel from "./SectionLabel";

export default function FounderSection() {
  return (
    <section className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36">
      <p className="eyebrow mb-10 md:mb-14">
        <span className="signature-line" aria-hidden="true" />
        The Vision Behind AGM
      </p>

      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <PlaceholderImage
          alt={`${founder.name}, ${founder.role}`}
          className="aspect-[4/5] w-full"
        />

        <div>
          <p className="eyebrow mb-4">
            <span className="signature-line" aria-hidden="true" />
            The Founder
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
            {founder.headline}
          </h2>
          <p className="text-agm-ink/80 text-lg leading-relaxed mb-8">{founder.bio}</p>
          <p className="font-display text-xl">{founder.name}</p>
          <p className="text-agm-grey text-sm uppercase tracking-widest2 mt-1">
            {founder.role}
          </p>
        </div>
      </div>

      <blockquote className="mt-20 md:mt-28 max-w-3xl mx-auto text-center">
        <p className="font-display text-2xl sm:text-3xl md:text-4xl leading-snug italic">
          &ldquo;{founder.quote}&rdquo;
        </p>
        {founder.quoteAttributed && (
          <footer className="mt-6">
            <p className="font-display text-lg not-italic">{founder.name}</p>
            <p className="text-agm-grey text-xs uppercase tracking-widest2 mt-1">
              {founder.role}
            </p>
          </footer>
        )}
      </blockquote>
    </section>
  );
}
