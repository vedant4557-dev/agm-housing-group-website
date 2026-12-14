import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SignatureThread from "@/components/SignatureThread";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import BackToTop from "@/components/BackToTop";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.agmhousing.com"),
  verification: {
  google: "9wdiVI4opQk7HbQmN50-P0bAlc7Fv7DXzLHCsvcwyoc",
},
  title: {
    default: "AGM Housing | Premium Real Estate Developer in Bhubaneswar",
    template: "%s | AGM Housing",
  },
  description:
    "AGM Housing is a Bhubaneswar-based real-estate developer creating thoughtfully designed residential spaces built on quality, functionality and contemporary living.",
  openGraph: {
    title: "AGM Housing | Premium Real Estate Developer in Bhubaneswar",
    description:
      "Thoughtfully designed homes for a changing Bhubaneswar. Explore AGM Housing's residential developments.",
    siteName: "AGM Housing Group",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-4 focus:left-4 focus:bg-agm-red focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:uppercase focus:tracking-widest2"
        >
          Skip to content
        </a>
        <SignatureThread />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <div className="h-16 md:hidden" aria-hidden="true" />
        <WhatsAppButton />
        <BackToTop />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
