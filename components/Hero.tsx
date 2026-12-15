
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-[clamp(420px,42.25vw,850px)] overflow-hidden bg-[#f5f3ef]">

      <Image
        src="/images/brand/agm-homepage-hero.webp.jpeg.png"
        alt="AGM Housing — Building spaces, shaping lives"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

    </section>
  );
}
