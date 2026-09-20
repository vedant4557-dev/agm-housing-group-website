import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-36">
      <SectionLabel>Legal</SectionLabel>
      <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-10">Privacy Policy</h1>

      <div className="prose-none space-y-8 text-agm-ink/80 leading-relaxed">
        <p>
          This page will set out how AGM Housing Group collects, uses, stores
          and protects information submitted through this website — including
          enquiry forms, site-visit bookings and callback requests.
        </p>

        <PolicySection title="Information We Collect">
          [TO BE PROVIDED — e.g. name, phone number, email address, project
          interest, and any message submitted through our contact forms.]
        </PolicySection>

        <PolicySection title="How We Use Your Information">
          [TO BE PROVIDED — e.g. to respond to enquiries, schedule site
          visits, and share relevant project updates. AGM Housing does not
          sell personal information to third parties.]
        </PolicySection>

        <PolicySection title="Third-Party Services">
          [TO BE PROVIDED — details of any CRM (e.g. Zoho), analytics (e.g.
          Google Analytics), or advertising platforms (e.g. Meta, Google Ads)
          used to process enquiries and measure site performance.]
        </PolicySection>

        <PolicySection title="Data Retention & Security">
          [TO BE PROVIDED — how long enquiry data is retained and the
          safeguards in place to protect it.]
        </PolicySection>

        <PolicySection title="Your Rights">
          [TO BE PROVIDED — how a visitor can request access to, correction
          of, or deletion of their data.]
        </PolicySection>

        <PolicySection title="Contact">
          For any privacy-related queries, reach us at [TO BE PROVIDED].
        </PolicySection>

        <p className="text-sm text-agm-grey pt-6 border-t border-agm-grey-light">
          This policy should be reviewed by legal counsel before AGM Housing
          publishes it live, particularly with respect to India&rsquo;s
          Digital Personal Data Protection Act, 2023.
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
