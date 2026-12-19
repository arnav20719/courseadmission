"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { Button, Input, Textarea, FieldLabel } from "./ui";
import { CheckCircleIcon, ArrowRightIcon } from "./ui/Icons";

export default function AdmissionForm({ collegeName }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const cleanName = name.trim();
    if (cleanName.length < 3 || cleanName.length > 50 || !/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      setError("Please enter a valid full name (3–50 letters).");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setLoading(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone,
          message: `${message ? `${message} - ` : ""}College: ${collegeName}`,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setMessage("");
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-[6px] border border-[#bbf7d0] bg-[#f0fdf4] p-6 text-center text-[#166534]"
      >
        <CheckCircleIcon size={28} className="mx-auto mb-2" />
        <h3 className="text-[15.5px] font-bold">Request submitted</h3>
        <p className="mt-1 text-[13px] text-[#166534]">
          Our counsellor will contact you {SITE.callbackPromise}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <FieldLabel htmlFor="af-name" required>
          Full name
        </FieldLabel>
        <Input
          id="af-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Enter your full name"
        />
      </div>

      <div>
        <FieldLabel htmlFor="af-phone" required>
          Phone number
        </FieldLabel>
        <Input
          id="af-phone"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
          required
          placeholder="10-digit mobile number"
          className="font-mono-num"
        />
      </div>

      <div>
        <FieldLabel htmlFor="af-message">Message (optional)</FieldLabel>
        <Textarea
          id="af-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Questions on fees, seats, or BSCC..."
        />
      </div>

      {error && (
        <p role="alert" className="text-[13px] font-medium text-[#b91c1c]">
          {error}
        </p>
      )}

      <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
        {loading ? "Submitting..." : "Submit inquiry"}
        {!loading && <ArrowRightIcon size={15} />}
      </Button>
    </form>
  );
}
