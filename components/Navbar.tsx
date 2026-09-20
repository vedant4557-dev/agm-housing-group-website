"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/site";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "bg-agm-off/95 backdrop-blur border-b border-agm-grey-light/60 text-agm-charcoal"
            : "bg-transparent text-white"
        }`}
      >
        <nav className="max-w-8xl mx-auto flex items-center justify-between px-6 md:px-10 h-20 md:h-24">
          <Logo />

          <ul className="hidden lg:flex items-center gap-10 text-sm uppercase tracking-widest2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative pb-1 hover:text-agm-red transition-colors duration-300 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-agm-red after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center border border-current px-5 py-2.5 text-xs uppercase tracking-widest2 hover:bg-agm-red hover:border-agm-red hover:text-white transition-colors duration-300"
            >
              Book a Site Visit
            </Link>
            <button
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 w-8"
            >
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
