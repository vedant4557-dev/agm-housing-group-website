// A brief, single-line mission statement directly beneath the hero —
// intentionally minimal (no image, no CTA) so the homepage moves quickly
// into Our Projects rather than lingering in exposition.
export default function ShortIntro() {
  return (
    <section className="max-w-3xl mx-auto px-6 md:px-10 pt-20 pb-6 md:pt-28 md:pb-10 text-center">
      <p className="eyebrow mb-5">
        <span className="signature-line" aria-hidden="true" />
        AGM Housing
      </p>
      <p className="font-display text-2xl md:text-3xl leading-snug text-agm-ink">
        A Bhubaneswar-based developer building thoughtfully designed
        residential spaces — because a home should be more than a structure.
      </p>
    </section>
  );
}
