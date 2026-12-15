
import Image from "next/image";
import Link from "next/link";
import SectionLabel from "./SectionLabel";

const constructionPhotos = [
  {
    src: "/images/construction/AGM%20-%20foundation%20image.jpeg",
    alt: "AGM Housing foundation construction work",
  },
  {
    src: "/images/construction/AGM%20-%20mivan%20finish%20.jpeg",
    alt: "AGM Housing Mivan construction finish",
  },
  {
    src: "/images/construction/AGM%20Finishing%20.jpeg",
    alt: "AGM Housing finishing work",
  },
  {
    src: "/images/construction/AGM%20-%20Architecture%20.jpeg",
    alt: "AGM Housing architectural work",
  },
];

export default function ConstructionSection() {
  return (
    <section className="bg-agm-off py-24 md:py-36">
      <div className="max-w-8xl mx-auto px-6 md:px-10">

        {/* Section Heading */}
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

        {/* Construction Photographs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">

          {constructionPhotos.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-square overflow-hidden"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}

        </div>

        {/* Our Approach Link */}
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
