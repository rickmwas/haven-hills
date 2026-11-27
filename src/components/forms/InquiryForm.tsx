"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

interface InquiryFormProps {
  propertyRef?: string;
  propertyTitle?: string;
  agentName?: string;
  mode?: "viewing" | "general" | "appraisal" | "management";
}

export function InquiryForm({
  propertyRef,
  propertyTitle,
  agentName,
  mode = "viewing",
}: InquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [viewingType, setViewingType] = useState<"in_person" | "whatsapp_live">(
    "in_person"
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Please enter your full name.");
      setStatus("error");
      return;
    }

    const cleanedPhone = phone.replace(/[\s-]/g, "");
    if (!/^(\+?\d{9,15}|0\d{9})$/.test(cleanedPhone)) {
      setErrorMsg("Please enter a valid phone number (e.g. +254 700 123 456).");
      setStatus("error");
      return;
    }

    if (!consent) {
      setErrorMsg("Please confirm consent so our advisor may contact you.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 450));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#264B37]/30 bg-[#F4F0E8] p-6 text-[#202A25]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#264B37] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-display text-[22px] leading-tight mb-1">
              Inquiry Recorded (Prototype)
            </h4>
            <p className="text-[14px] text-[#4A544E] mb-3">
              Thank you, {name}.{" "}
              {agentName
                ? `${agentName} will confirm availability and follow up within one business day.`
                : "A Haven & Hill advisor will respond within one business day."}
              {propertyRef ? ` Reference: ${propertyRef}.` : ""}
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setMessage("");
              }}
              className="text-[13px] font-medium underline underline-offset-4 text-[#202A25] hover:text-[#7D633F]"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {propertyRef && (
        <div className="text-[12px] uppercase tracking-[0.08em] text-[#7D633F] font-medium border-b border-[rgba(32,42,37,0.12)] pb-2">
          Reference: {propertyRef}
          {propertyTitle ? ` — ${propertyTitle}` : ""}
        </div>
      )}

      {mode === "viewing" && (
        <div>
          <span className="block text-[13px] font-medium text-[#202A25] mb-1.5">
            Viewing Format
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setViewingType("in_person")}
              className={`min-h-[44px] px-3 text-[13px] font-medium border transition-colors ${
                viewingType === "in_person"
                  ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                  : "bg-white text-[#202A25] border-[rgba(32,42,37,0.25)] hover:border-[#202A25]"
              }`}
            >
              In-Person Viewing
            </button>
            <button
              type="button"
              onClick={() => setViewingType("whatsapp_live")}
              className={`min-h-[44px] px-3 text-[13px] font-medium border transition-colors ${
                viewingType === "whatsapp_live"
                  ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                  : "bg-white text-[#202A25] border-[rgba(32,42,37,0.25)] hover:border-[#202A25]"
              }`}
            >
              Live WhatsApp Tour
            </button>
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="hh-name"
          className="block text-[13px] font-medium text-[#202A25] mb-1"
        >
          Full Name <span className="text-[#9B2C2C]">*</span>
        </label>
        <input
          id="hh-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Wanjiku Kamau"
          className="w-full min-h-[44px] px-3.5 bg-white border border-[rgba(32,42,37,0.28)] text-[16px] text-[#202A25] rounded-[2px]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="hh-phone"
            className="block text-[13px] font-medium text-[#202A25] mb-1"
          >
            Phone / WhatsApp <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="hh-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+254 700 123 456"
            className="w-full min-h-[44px] px-3.5 bg-white border border-[rgba(32,42,37,0.28)] text-[16px] text-[#202A25] rounded-[2px]"
          />
        </div>
        <div>
          <label
            htmlFor="hh-email"
            className="block text-[13px] font-medium text-[#202A25] mb-1"
          >
            Email Address
          </label>
          <input
            id="hh-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full min-h-[44px] px-3.5 bg-white border border-[rgba(32,42,37,0.28)] text-[16px] text-[#202A25] rounded-[2px]"
          />
        </div>
      </div>

      {mode === "viewing" && (
        <div>
          <label
            htmlFor="hh-date"
            className="block text-[13px] font-medium text-[#202A25] mb-1"
          >
            Preferred Date (or leave blank to arrange)
          </label>
          <input
            id="hh-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full min-h-[44px] px-3.5 bg-white border border-[rgba(32,42,37,0.28)] text-[16px] text-[#202A25] rounded-[2px]"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="hh-message"
          className="block text-[13px] font-medium text-[#202A25] mb-1"
        >
          Notes or Questions
        </label>
        <textarea
          id="hh-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share preferred times, financing questions, or specific requirements..."
          className="w-full p-3.5 bg-white border border-[rgba(32,42,37,0.28)] text-[16px] text-[#202A25] rounded-[2px]"
        />
      </div>

      <label className="flex items-start gap-2.5 text-[13px] text-[#4A544E] cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#202A25]"
        />
        <span>
          I consent to Haven &amp; Hill Realty contacting me regarding this
          inquiry in accordance with the Privacy Notice.
        </span>
      </label>

      {status === "error" && errorMsg && (
        <p
          role="alert"
          aria-live="polite"
          className="text-[13px] text-[#9B2C2C] font-medium"
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full min-h-[48px] px-6 bg-[#202A25] text-[#F4F0E8] text-[14px] font-medium tracking-[0.04em] rounded-[3px] hover:bg-[#2D3B34] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
        {mode === "viewing"
          ? viewingType === "whatsapp_live"
            ? "Request Live WhatsApp Tour"
            : "Request Private Viewing"
          : mode === "appraisal"
            ? "Request Market Appraisal"
            : mode === "management"
              ? "Request Management Proposal"
              : "Send Inquiry"}
      </button>
    </form>
  );
}
