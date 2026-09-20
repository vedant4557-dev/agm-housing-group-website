import Link from "next/link";
import PlaceholderImage from "./PlaceholderImage";

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <PlaceholderImage
        alt="Cinematic architectural hero — AGM Housing exterior at dusk"
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-agm-charcoal/80 via-agm-charcoal/20 to-agm-charcoal/40" />

      <div className="relative z-10 h-full max-w-8xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-24 md:pb-28">
        <p className="eyebrow text-white/90 mb-5">
          <span className="signature-line" aria-hidden="true" />
          AGM Housing Group — Bhubaneswar
        </p>
        <h1 className="font-display text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.02] max-w-4xl">
          Building Spaces.
          <br />
          Shaping Lives.
        </h1>
        <p className="text-white/85 text-lg md:text-xl mt-6 max-w-lg">
          Thoughtfully designed homes for a changing Bhubaneswar.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <Link
            href="/#projects"
            className="bg-agm-red text-white px-7 py-4 text-xs uppercase tracking-widest2 hover:bg-agm-red-dark transition-colors duration-300"
          >
            Explore Projects →
          </Link>
          <Link
            href="/contact"
            className="border border-white/70 text-white px-7 py-4 text-xs uppercase tracking-widest2 hover:bg-white hover:text-agm-charcoal transition-colors duration-300"
          >
            Book a Site Visit →
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70">
        <span className="text-[10px] uppercase tracking-widest2">Scroll</span>
        <span className="w-px h-10 bg-white/50 animate-pulse" aria-hidden="true" />
      </div>
    </section>
  );
}
