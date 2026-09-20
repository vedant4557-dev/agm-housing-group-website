export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow mb-4 md:mb-6">
      <span className="signature-line" aria-hidden="true" />
      {children}
    </p>
  );
}
