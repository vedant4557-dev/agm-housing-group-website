"use client";

import { site } from "@/data/site";
import { track } from "@/lib/analytics";

export default function WhatsAppButton() {
  const number = site.whatsapp.replace(/\D/g, "");
  const href = number
    ? `https://wa.me/${number}?text=${encodeURIComponent("Hi AGM Housing, I'd like to know more.")}`
    : "#";

  return (
    <a
      href={href}
      onClick={() => track("whatsapp_click", { location: "floating_button" })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AGM Housing on WhatsApp"
      className="fixed z-40 bottom-5 right-5 md:bottom-8 md:right-8 hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-agm-charcoal text-white shadow-lg hover:bg-agm-red transition-colors duration-300"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.7.44 3.36 1.29 4.82L2 22l5.42-1.42a9.87 9.87 0 0 0 4.62 1.18h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.51 2 12.04 2zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.3-1.63-.6-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.55-1.16-2.96 0-1.4.73-2.09 1-2.38.24-.27.53-.34.71-.34.18 0 .35 0 .5.01.16.01.38-.06.6.45.24.56.8 1.96.87 2.1.07.14.11.31.02.5-.09.19-.13.31-.26.48-.13.16-.28.36-.4.48-.13.13-.27.28-.11.55.15.27.68 1.12 1.47 1.81 1.01.9 1.87 1.18 2.14 1.31.27.13.42.11.58-.07.16-.18.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.27.13.44.19.5.3.07.11.07.63-.17 1.31z" />
      </svg>
    </a>
  );
}
