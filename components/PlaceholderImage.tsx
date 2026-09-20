// Renders a clearly-marked placeholder wherever a real AGM photograph
// belongs. Swap these out image-by-image once photography is supplied —
// see /public/images/README.md for the expected folder + naming structure.

type Props = {
  alt: string;
  className?: string;
  label?: string;
};

export default function PlaceholderImage({ alt, className = "", label }: Props) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`placeholder-frame flex items-end justify-start p-4 md:p-6 ${className}`}
    >
      <span className="text-[10px] md:text-xs uppercase tracking-widest2 text-agm-grey/80 bg-agm-off/70 px-2 py-1">
        {label ?? alt}
      </span>
    </div>
  );
}
