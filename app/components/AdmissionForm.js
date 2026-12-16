"use client";

import { useState } from "react";
import { Button, Input, Textarea, FieldLabel } from "./ui";
import { CheckCircleIcon, ArrowRightIcon } from "./ui/Icons";

export default function AdmissionForm({ collegeName }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          message: `${message} - College: ${collegeName}`,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setMessage("");
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="border border-[#bbf7d0] bg-[#dcfce7] p-6 text-center text-[#006624]"
      >
        <CheckCircleIcon size={30} className="mx-auto mb-2" />
        <h3 className="text-[16px] font-semibold">Thank you!</h3>
        <p className="mt-1 text-[13px] text-[#14532d]">
          We&apos;ll contact you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <FieldLabel htmlFor="af-name" required>
          Full Name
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
          Phone Number
        </FieldLabel>
        <Input
          id="af-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          placeholder="Enter your mobile number"
        />
      </div>

      <div>
        <FieldLabel htmlFor="af-message">Message (Optional)</FieldLabel>
        <Textarea
          id="af-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Any specific questions?"
        />
      </div>

      <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
        {loading ? "Submitting..." : "Submit Inquiry"}
        {!loading && <ArrowRightIcon size={15} />}
      </Button>
    </form>
  );
}
