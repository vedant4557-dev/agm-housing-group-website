import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PlaceholderImage from "@/components/PlaceholderImage";
import SectionLabel from "@/components/SectionLabel";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a site visit or request a callback from AGM Housing Group, Bhubaneswar.",
};

export default function ContactPage() {
  return (
    <section className="max-w-8xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-36">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <SectionLabel>Contact</SectionLabel>
          <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-6">
            Let&rsquo;s talk about your next address.
          </h1>
          <p className="text-agm-ink/80 text-lg leading-relaxed mb-10 max-w-md">
            Book a site visit, request a callback, or just say hello. We
            typically respond within one business day.
          </p>

          <div className="space-y-4 mb-10">
            <ContactRow label="Phone" value={site.phone} />
            <ContactRow label="Email" value={site.email} />
            <ContactRow label="Office" value={site.address} />
          </div>

          <PlaceholderImage alt="AGM Housing office / location" className="aspect-[4/3] w-full" />
        </div>

        <div className="bg-white/60 p-6 md:p-10 border border-agm-grey-light">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 border-t border-agm-grey-light pt-3">
      <span className="text-xs uppercase tracking-widest2 text-agm-grey w-20 shrink-0">
        {label}
      </span>
      <span className="text-agm-ink/80">{value}</span>
    </div>
  );
}
