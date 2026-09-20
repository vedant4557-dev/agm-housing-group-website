// Lightweight, provider-agnostic event tracking.
// Wire this into GA4 / GTM / Meta Pixel / Google Ads by filling in the
// dispatch functions below — the rest of the app only ever calls `track()`.

export type AnalyticsEvent =
  | "page_view"
  | "project_view"
  | "lead_form_start"
  | "lead_form_submit"
  | "site_visit_click"
  | "brochure_download"
  | "whatsapp_click"
  | "phone_click"
  | "contact_click";

type EventPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, payload: EventPayload = {}) {
  if (typeof window === "undefined") return;

  // Google Tag Manager / GA4
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });

  // Direct gtag fallback (Google Ads / GA4 without GTM)
  window.gtag?.("event", event, payload);

  // Meta Pixel
  window.fbq?.("trackCustom", event, payload);

  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", event, payload);
  }
}

export function captureUTMParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const out: Record<string, string> = {};
  keys.forEach((k) => {
    const v = params.get(k);
    if (v) out[k] = v;
  });
  return out;
}
