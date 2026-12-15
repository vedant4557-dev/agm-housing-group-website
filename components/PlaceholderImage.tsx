
import Image from "next/image";

type Props = {
  alt: string;
  className?: string;
  label?: string;
};

function getImage(alt: string): string | null {
  const text = alt.toLowerCase();

  if (text.includes("qala")) {
    return "/images/projects/qala/AGM%20-%20QALA.jpeg";
  }

  if (text.includes("elegance")) {
    return "/images/projects/elegance/AGM-%20Elegance.jpeg";
  }

  if (text.includes("cinematic architectural hero")) {
    return "/images/brand/AGM%20-%20exterior.jpeg";
  }

  if (text.includes("architectural detail")) {
    return "/images/brand/AGM%20-%20drawings%20.jpeg";
  }

  if (text.includes("company story hero")) {
    return "/images/lifestyle/AGM%20Housing%20Sunlit%20Lobby%20(1).png";
  }

  return null;
}

export default function PlaceholderImage({
  alt,
  className = "",
  label,
}: Props) {
  const src = getImage(alt);

  if (!src) {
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

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        priority={alt.toLowerCase().includes("cinematic architectural hero")}
      />

      {label && (
        <span className="absolute bottom-4 left-4 text-[10px] md:text-xs uppercase tracking-widest2 text-white bg-black/40 px-3 py-2">
          {label}
        </span>
      )}
    </div>
  );
}
