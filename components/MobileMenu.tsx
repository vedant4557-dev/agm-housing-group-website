"use client";

import Link from "next/link";
import { useEffect } from "react";
import { navLinks, site } from "@/data/site";
import { track } from "@/lib/analytics";
import Logo from "./Logo";

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  // Lock background scroll while the menu is open, and let Escape close it —
  // small details that keep the overlay feeling native rather than bolted on.
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      className={`fixed inset-0 z-50 bg-agm-charcoal text-white transition-transform duration-500 ease-signature lg:hidden ${
        open ? "translate-y-0" : "-translate-y-full pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between px-6 h-20">
        <Logo className="text-white" onClose={onClose} />
        <button aria-label="Close menu" onClick={onClose} className="text-3xl leading-none">
          &times;
        </button>
      </div>

      <nav className="flex flex-col px-6 mt-10 gap-6">
        {navLinks.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="font-display text-4xl border-b border-white/10 pb-4 hover:text-agm-red transition-colors"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-8 left-6 right-6 flex flex-col gap-3">
        <Link
          href="/contact"
          onClick={onClose}
          className="text-center bg-agm-red py-4 uppercase tracking-widest2 text-xs"
        >
          Book a Site Visit
        </Link>
        <a
          href={site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : "#"}
          onClick={() => track("whatsapp_click", { location: "mobile_menu" })}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center border border-white/30 py-4 uppercase tracking-widest2 text-xs"
        >
          WhatsApp Us
        </a>
      </div>
    </div>
  );
}

