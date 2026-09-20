import Link from "next/link";

// Single source of truth for the AGM Housing wordmark, used in the desktop
// navbar, mobile menu, and footer. No official logo asset (SVG/PNG) has
// been supplied to this repository, so this renders as a styled text
// wordmark — AGM in the surrounding text color, "Housing" in AGM Red — per
// the brand brief. To swap in the real logo once supplied:
//   1. Place the file at /public/images/brand/logo.svg (and a light/dark
//      variant if needed).
//   2. Replace the <span> markup below with a Next.js <Image> pointing at it.
// Always clickable, always returns to the homepage.
export default function Logo({
  className = "",
  onClose,
}: {
  className?: string;
  onClose?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClose}
      aria-label="AGM Housing — Home"
      className={`font-display text-lg md:text-xl tracking-wide inline-flex items-baseline ${className}`}
    >
      AGM&nbsp;<span className="text-agm-red">Housing</span>
    </Link>
  );
}
