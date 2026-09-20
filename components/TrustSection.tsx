import { trustStats } from "@/data/site";
import SectionLabel from "./SectionLabel";

export default function TrustSection() {
  return (
    <section className="bg-agm-off py-24 md:py-32">
      <div className="max-w-8xl mx-auto px-6 md:px-10">
        <SectionLabel>Why AGM</SectionLabel>
        <div className="grid sm:grid-cols-3 gap-10 mt-6">
          {trustStats.map((stat) => (
            <div key={stat.label} className="border-t border-agm-grey-light pt-6">
              <p className="font-display text-4xl md:text-5xl text-agm-red">{stat.value}</p>
              <p className="text-agm-grey text-sm uppercase tracking-widest2 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <p className="text-agm-grey text-xs mt-10 max-w-lg">
          Figures above will be published once confirmed by AGM Housing. AGM
          does not publish estimated or placeholder statistics as fact on the
          live site.
        </p>
      </div>
    </section>
  );
}
