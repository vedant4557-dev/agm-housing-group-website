import { philosophyPrinciples } from "@/data/site";

export default function PhilosophySection() {
  return (
    <section className="bg-agm-charcoal text-white py-24 md:py-32">
      <div className="max-w-8xl mx-auto px-6 md:px-10 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight max-w-3xl mx-auto mb-14">
          A vision that continues through every development.
        </h2>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-6">
          {philosophyPrinciples.map((principle, i) => (
            <span key={principle} className="flex items-center gap-3 text-sm md:text-base uppercase tracking-widest2 text-white/80">
              {i > 0 && <span className="text-agm-red">/</span>}
              {principle}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
