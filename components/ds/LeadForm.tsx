"use client";
// Lead form in the design system look. It sends the same way as QuoteDialog:
// email + Meta CAPI + GHL through submitQuoteRequest, with the same event id.
import { ChangeEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { submitQuoteRequest } from "@/app/api/email/actions";

export type LeadFormOption = { label: string; value: string };

function LeadFormInner({
  title,
  button,
  options,
  message = "Couch cleaning (landing page form)",
  idPrefix,
}: {
  title: string;
  button: string;
  options?: LeadFormOption[];
  message?: string;
  idPrefix: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const searchParams = useSearchParams();

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value.replace(/[^a-zA-Z\s]/g, ""));
  };

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 10) value = value.slice(0, 10);
    if (value.length > 6)
      value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
    else if (value.length > 3) value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    else if (value.length > 0) value = `(${value}`;
    setPhone(value);
  };

  const handleSubmit = async (formData: FormData) => {
    setStatus("loading");

    // Same deduplication id shape as QuoteDialog, for Meta CAPI.
    const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    formData.append("eventId", eventId);

    const nameParts = name.trim().split(/\s+/);
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    const utmSource = searchParams.get("utm_source") || "direct";
    const utmMedium = searchParams.get("utm_medium") || "none";
    const utmCampaign = searchParams.get("utm_campaign") || "none";
    const utmContent = searchParams.get("utm_content") || "none";
    const utmTerm = searchParams.get("utm_term") || "none";

    formData.append("utmSource", utmSource);
    formData.append("utmMedium", utmMedium);
    formData.append("utmCampaign", utmCampaign);
    formData.append("utmContent", utmContent);
    formData.append("utmTerm", utmTerm);

    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      const payload: Record<string, unknown> = {
        event: "form_submitted",
        event_id: eventId,
        first_name: firstName,
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
      };
      if (lastName) payload.last_name = lastName;
      window.dataLayer.push(payload);
    }

    const result = await submitQuoteRequest(formData);
    setStatus(result.success ? "success" : "error");
  };

  if (status === "success") {
    return (
      <div className="ds-card ds-stack" role="status">
        <p className="ds-title">We got your request.</p>
        <p className="ds-body">
          We will text you at {phone}. Reply with a photo of your couch and we
          will send you the exact price.
        </p>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="ds-card ds-stack">
      <p className="ds-title">{title}</p>
      <label className="ds-stack gap-1" htmlFor={`${idPrefix}-name`}>
        <span className="ds-small font-semibold text-foreground">Name</span>
        <input
          id={`${idPrefix}-name`}
          className="ds-field"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={name}
          onChange={handleNameChange}
          required
        />
      </label>
      <label className="ds-stack gap-1" htmlFor={`${idPrefix}-phone`}>
        <span className="ds-small font-semibold text-foreground">Phone</span>
        <input
          id={`${idPrefix}-phone`}
          className="ds-field"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(000) 000-0000"
          value={phone}
          onChange={handlePhoneChange}
          required
          minLength={14}
        />
      </label>
      {options?.length ? (
        <label className="ds-stack gap-1" htmlFor={`${idPrefix}-item`}>
          <span className="ds-small font-semibold text-foreground">Your couch</span>
          <select
            id={`${idPrefix}-item`}
            className="ds-field"
            name="message"
            defaultValue={options[0].value}
            required
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      ) : (
        // No couch picker: fewer fields. The lead still says where it came from.
        <input type="hidden" name="message" value={message} />
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary mt-1 w-full"
      >
        {status === "loading" ? "Sending" : button}
      </button>
      {status === "error" && (
        <p className="ds-small text-danger" role="alert">
          The form did not send. Please try again or call us.
        </p>
      )}
      <p className="ds-small">
        By sending this form you agree to our{" "}
        <a href="/policy" className="font-semibold text-primary-800 underline">
          Privacy Policy
        </a>{" "}
        and to get texts from Angara Steamers about your request.
      </p>
    </form>
  );
}

export function LeadForm(props: {
  title: string;
  button: string;
  options?: LeadFormOption[];
  message?: string;
  idPrefix: string;
}) {
  return (
    <Suspense fallback={null}>
      <LeadFormInner {...props} />
    </Suspense>
  );
}
