"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { track } from "@/lib/analytics";

// A persistent, thumb-reachable action bar for mobile — the brief calls
// this out explicitly (Section 20) as distinct from a "shrunk desktop
// design." Desktop keeps the floating WhatsApp button only.
export default function MobileStickyCTA() {
  const whatsappHref = site.whatsapp
    ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hi AGM Housing, I'd like to know more."
      )}`
    : "#";
  const phoneHref = site.phone && site.phone !== "[TO BE PROVIDED]" ? `tel:${site.phone}` : "#";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-3 md:hidden bg-agm-charcoal text-white border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
      <a
        href={phoneHref}
        onClick={() => track("phone_click", { location: "mobile_sticky_bar" })}
        className="flex flex-col items-center justify-center gap-1 py-3 text-[10px] uppercase tracking-widest2 border-r border-white/10 active:bg-white/5"
      >
        <PhoneIcon />
        Call
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { location: "mobile_sticky_bar" })}
        className="flex flex-col items-center justify-center gap-1 py-3 text-[10px] uppercase tracking-widest2 border-r border-white/10 active:bg-white/5"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
      <Link
        href="/contact"
        onClick={() => track("site_visit_click", { location: "mobile_sticky_bar" })}
        className="flex flex-col items-center justify-center gap-1 py-3 text-[10px] uppercase tracking-widest2 bg-agm-red active:bg-agm-red-dark"
      >
        <CalendarIcon />
        Site Visit
      </Link>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 3.6c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.7.44 3.36 1.29 4.82L2 22l5.42-1.42a9.87 9.87 0 0 0 4.62 1.18h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.51 2 12.04 2zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.3-1.63-.6-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.55-1.16-2.96 0-1.4.73-2.09 1-2.38.24-.27.53-.34.71-.34.18 0 .35 0 .5.01.16.01.38-.06.6.45.24.56.8 1.96.87 2.1.07.14.11.31.02.5-.09.19-.13.31-.26.48-.13.16-.28.36-.4.48-.13.13-.27.28-.11.55.15.27.68 1.12 1.47 1.81 1.01.9 1.87 1.18 2.14 1.31.27.13.42.11.58-.07.16-.18.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.27.13.44.19.5.3.07.11.07.63-.17 1.31z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" strokeLinecap="round" />
    </svg>
  );
}
