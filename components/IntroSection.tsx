import Link from "next/link";
import PlaceholderImage from "./PlaceholderImage";
import SectionLabel from "./SectionLabel";

export default function IntroSection() {
  return (
    <section className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
      <div className="order-2 md:order-1">
        <SectionLabel>AGM Housing</SectionLabel>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight max-w-xl">
          Creating places people are proud to call home.
        </h2>
        <p className="text-agm-ink/80 text-base md:text-lg mt-6 max-w-lg leading-relaxed">
          AGM Housing is a Bhubaneswar-based real-estate developer focused on
          creating thoughtfully designed residential spaces with an emphasis
          on quality, functionality and contemporary living.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 mt-8 text-sm uppercase tracking-widest2 border-b border-agm-red pb-1 hover:gap-3 transition-all duration-300"
        >
          Discover Our Story →
        </Link>
      </div>
      <div className="order-1 md:order-2">
        <PlaceholderImage
          alt="AGM Housing architectural detail"
          className="aspect-[10/11] w-full"
        />
      </div>
    </section>
  );
}
