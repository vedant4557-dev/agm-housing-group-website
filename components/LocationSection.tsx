
import Image from "next/image";
import SectionLabel from "./SectionLabel";

const focusAreas = [
  "Connectivity",
  "Infrastructure",
  "Urban Growth",
  "Lifestyle",
];

export default function LocationSection() {
  return (
    <section className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36 grid md:grid-cols-2 gap-12 md:gap-20 items-center">

      <div>
        <SectionLabel>Bhubaneswar</SectionLabel>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
          Rooted in Bhubaneswar. Built for what’s next.
        </h2>

        <p className="text-agm-ink/80 text-lg leading-relaxed mb-8">
          AGM Housing builds where it understands the city best.
          Every development is shaped around how Bhubaneswar
          is growing — and how people want to live within it.
        </p>

        <ul className="grid grid-cols-2 gap-4">
          {focusAreas.map((area) => (
            <li
              key={area}
              className="text-sm uppercase tracking-widest2 border-t border-agm-grey-light pt-3"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative w-full aspect-[4/5] overflow-hidden">
        <Image
          src="/images/brand/agm-bhubaneswar-city.webp.jpeg"
          alt="AGM Housing — Building beyond today in Bhubaneswar"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

    </section>
  );
}
