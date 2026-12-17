"use client";
import { LeadExtras, TextConsent } from "@/components/common/LeadExtras";
import { Suspense, useState, ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { submitQuoteRequest } from "@/app/api/email/actions";

function QuoteDialogInner({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const searchParams = useSearchParams();

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
    setName(value);
  };

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 10) value = value.slice(0, 10);
    if (value.length > 6)
      value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
    else if (value.length > 3)
      value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    else if (value.length > 0) value = `(${value}`;
    setPhone(value);
  };

  const handleSubmit = async (formData: FormData) => {
    setStatus("loading");

    // Preserve exact deduplication ID structure for Meta CAPI
    const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    formData.append("eventId", eventId);

    // Split full name into first and last name to match server-side Meta CAPI data (browser advanced matching)
    const nameParts = name.trim().split(/\s+/);
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    // Capture UTM parameters for attribution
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
      const dataLayerPayload: Record<string, unknown> = {
        event: "form_submitted",
        event_id: eventId,
        first_name: firstName,
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
      };
      // Only include last_name if we actually have one — avoids pushing an empty string
      // when someone submits a single-word name
      if (lastName) {
        dataLayerPayload.last_name = lastName;
      }
      window.dataLayer.push(dataLayerPayload);
    }

    const result = await submitQuoteRequest(formData);

    if (result.success) {
      setStatus("success");
      setTimeout(() => {
        setOpen(false);
        setStatus("idle");
        setName("");
        setPhone("");
        setMessage("");
      }, 3000);
    } else {
      setStatus("idle");
      alert("Failed. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="sm:max-w-md bg-background border border-primary/20 p-8 shadow-2xl rounded-2xl">
        {status === "success" ? (
          <div className="text-center py-8">
            <h3 className="text-lead font-bold text-primary">Request Sent!</h3>
            <p className="text-muted mt-2">We will be in touch shortly.</p>
          </div>
        ) : (
          <form action={handleSubmit} className="flex flex-col gap-6">
            <div>
              <h2 className="text-lead font-bold tracking-tight text-foreground">
                Get a Quote for Upholstery or Carpets Cleaning
              </h2>
              <p className="text-muted mt-1 text-small">
                Fill out your details below. I will contact you ASAP.
              </p>
            </div>

            <input
              name="name"
              placeholder="Your Name"
              value={name}
              onChange={handleNameChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-primary/5 border border-primary/10 focus:ring-2 focus:ring-primary outline-none transition-all text-foreground"
            />
            <input
              name="phone"
              placeholder="(000) 000-0000"
              value={phone}
              onChange={handlePhoneChange}
              required
              minLength={14}
              className="w-full px-4 py-3 rounded-lg bg-primary/5 border border-primary/10 focus:ring-2 focus:ring-primary outline-none transition-all text-foreground"
            />
            <input
              name="message"
              placeholder="What do you need cleaned?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-primary/5 border border-primary/10 focus:ring-2 focus:ring-primary outline-none transition-all text-foreground"
            />

            <LeadExtras inputClassName="w-full px-4 py-3 h-auto rounded-lg bg-primary/5 border border-primary/10 focus:ring-2 focus:ring-primary outline-none transition-all text-foreground" />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-800 transition-colors disabled:opacity-50 touch-feedback"
            >
              {status === "loading" ? "SENDING..." : "GET FREE QUOTE"}
            </button>
          </form>
        )}
        <TextConsent className="mt-4" />
      </DialogContent>
    </Dialog>
  );
}

export function QuoteDialog({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <QuoteDialogInner>{children}</QuoteDialogInner>
    </Suspense>
  );
}
