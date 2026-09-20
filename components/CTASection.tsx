import Link from "next/link";
import { site } from "@/data/site";

export default function CTASection() {
  return (
    <section className="relative bg-agm-charcoal text-white py-28 md:py-40 text-center overflow-hidden">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-tight mb-10">
          Your next address could start here.
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="bg-agm-red px-8 py-4 text-xs uppercase tracking-widest2 hover:bg-agm-red-dark transition-colors duration-300"
          >
            Book a Site Visit →
          </Link>
          <Link
            href="/contact"
            className="border border-white/60 px-8 py-4 text-xs uppercase tracking-widest2 hover:bg-white hover:text-agm-charcoal transition-colors duration-300"
          >
            Talk to AGM Housing →
          </Link>
        </div>
        <a
          href={site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : "#"}
          className="inline-block mt-8 text-sm text-white/70 underline underline-offset-4"
        >
          or message us on WhatsApp
        </a>
      </div>
    </section>
  );
}
