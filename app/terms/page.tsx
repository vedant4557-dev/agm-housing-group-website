import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-36">
      <SectionLabel>Legal</SectionLabel>
      <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-10">
        Terms &amp; Conditions
      </h1>

      <div className="space-y-8 text-agm-ink/80 leading-relaxed">
        <p>
          These terms govern the use of this website and any enquiries
          submitted through it. They do not constitute a sale agreement,
          allotment letter, or any binding real-estate transaction.
        </p>

        <PolicySection title="Website Use">
          [TO BE PROVIDED — permitted use of this website's content, and
          restrictions on reproduction or commercial use.]
        </PolicySection>

        <PolicySection title="Project Information">
          Renderings, layouts, specifications and imagery on this website are
          indicative and subject to change during design development and
          construction. [TO BE PROVIDED — final disclaimer language, to be
          reviewed alongside RERA disclosures for each project.]
        </PolicySection>

        <PolicySection title="No Offer or Booking">
          Nothing on this website constitutes an offer, allotment, or booking
          confirmation. All bookings are subject to a separate agreement
          executed directly with AGM Housing Group.
        </PolicySection>

        <PolicySection title="RERA Disclosure">
          [TO BE PROVIDED — RERA registration numbers and the relevant RERA
          website link for each project, once available.]
        </PolicySection>

        <PolicySection title="Limitation of Liability">
          [TO BE PROVIDED.]
        </PolicySection>

        <PolicySection title="Governing Law">
          These terms are governed by the laws of India, with courts in
          Bhubaneswar, Odisha having jurisdiction. [TO BE PROVIDED — confirm
          with legal counsel.]
        </PolicySection>

        <p className="text-sm text-agm-grey pt-6 border-t border-agm-grey-light">
          This page should be finalized by legal counsel, in line with RERA
          (Odisha) requirements, before going live.
        </p>
      </div>
    </section>
  );
}

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl mb-3">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
