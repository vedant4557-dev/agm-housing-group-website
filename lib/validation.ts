// Indian mobile numbers: optional +91 / 0 prefix, then a 10-digit number
// starting 6-9.
const INDIAN_PHONE_REGEX = /^(?:\+91|0)?[6-9]\d{9}$/;

export function isValidIndianPhone(value: string): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  return INDIAN_PHONE_REGEX.test(cleaned);
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Shape expected by the future Zoho CRM lead integration layer.
// See app/api/lead/route.ts for where this gets assembled and sent.
export type ZohoLeadPayload = {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  project: string;
  source: string;
  campaign?: string;
  medium?: string;
  landing_page: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  lead_type: "site_visit" | "callback" | "brochure" | "general_enquiry";
  message?: string;
};
