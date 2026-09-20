"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { isValidIndianPhone, isValidEmail } from "@/lib/validation";
import { captureUTMParams, track } from "@/lib/analytics";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm({ defaultProject }: { defaultProject?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim();

    if (!name) return setError("Please enter your name.");
    if (!isValidIndianPhone(phone)) return setError("Enter a valid 10-digit Indian mobile number.");
    if (email && !isValidEmail(email)) return setError("Enter a valid email address.");

    setStatus("loading");
    track("lead_form_submit", { project: String(form.get("project") || "") });

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          project: form.get("project"),
          message: form.get("message"),
          preferredTime: form.get("preferredTime"),
          lead_type: "general_enquiry",
          source: "website",
          utm: captureUTMParams(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-agm-red/40 bg-agm-red/5 p-8 text-center">
        <p className="font-display text-2xl mb-2">Thank you.</p>
        <p className="text-agm-ink/75">
          Your enquiry has been received. Someone from AGM Housing will reach
          out shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => {
        if (!touched) {
          track("lead_form_start");
          setTouched(true);
        }
      }}
      className="space-y-6"
    >
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Email" name="email" type="email" />
        <div>
          <label className="text-xs uppercase tracking-widest2 text-agm-grey">Project</label>
          <select
            name="project"
            defaultValue={defaultProject ?? "General"}
            className="w-full mt-2 bg-transparent border-b border-agm-grey-light py-3 focus:border-agm-red outline-none"
          >
            <option value="General">General Enquiry</option>
            {projects.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Field label="Preferred Contact Time (optional)" name="preferredTime" />
      <div>
        <label className="text-xs uppercase tracking-widest2 text-agm-grey">Message</label>
        <textarea
          name="message"
          rows={4}
          className="w-full mt-2 bg-transparent border-b border-agm-grey-light py-3 focus:border-agm-red outline-none resize-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-agm-red text-sm">
          {error}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-agm-red text-sm">
          Something went wrong. Please try again, or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        aria-busy={status === "loading"}
        className="w-full sm:w-auto bg-agm-red text-white px-8 py-4 text-xs uppercase tracking-widest2 hover:bg-agm-red-dark transition-colors duration-300 disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Request a Callback"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest2 text-agm-grey">
        {label}
        {required && <span className="text-agm-red"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full mt-2 bg-transparent border-b border-agm-grey-light py-3 focus:border-agm-red outline-none"
      />
    </div>
  );
}
