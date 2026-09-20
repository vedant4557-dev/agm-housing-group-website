import { NextRequest, NextResponse } from "next/server";
import { isValidEmail, isValidIndianPhone, ZohoLeadPayload } from "@/lib/validation";

// This route receives enquiry / site-visit / callback submissions from the
// contact form and, once configured, forwards them to Zoho CRM.
//
// Required env vars (set these in Vercel — never commit real values):
//   ZOHO_CRM_WEBHOOK_URL
//   ZOHO_CRM_API_TOKEN
//
// Until those are configured, submissions are validated and logged only.

export async function POST(req: NextRequest) {
  const body = await req.json();

  const { name, phone, email, project, message, source, utm } = body ?? {};

  if (!name || typeof name !== "string") {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!phone || !isValidIndianPhone(phone)) {
    return NextResponse.json(
      { error: "Enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }
  if (email && !isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const [first_name, ...rest] = String(name).trim().split(" ");

  const lead: ZohoLeadPayload = {
    first_name,
    last_name: rest.join(" ") || "-",
    phone,
    email: email ?? "",
    project: project ?? "General",
    source: source ?? "website",
    landing_page: req.headers.get("referer") ?? "",
    lead_type: body?.lead_type ?? "general_enquiry",
    message,
    ...utm,
  };

  const webhookUrl = process.env.ZOHO_CRM_WEBHOOK_URL;
  const apiToken = process.env.ZOHO_CRM_API_TOKEN;

  if (webhookUrl && apiToken) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Zoho-oauthtoken ${apiToken}`,
        },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("Zoho CRM forwarding failed:", err);
      // Do not fail the user-facing request just because CRM sync failed.
    }
  } else {
    console.info("[lead captured — CRM not yet configured]", lead);
  }

  return NextResponse.json({ ok: true });
}
