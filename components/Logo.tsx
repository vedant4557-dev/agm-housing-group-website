
import Link from "next/link";
import Image from "next/image";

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
      aria-label="AGM Housing - Home"
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src="/images/brand/agm-original-logo.png"
        alt="AGM Housing"
        width={144}
        height={68}
        priority
        className="w-[110px] md:w-[135px] h-auto object-contain"
      />
    </Link>
  );
}
