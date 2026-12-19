"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card, Button, Input, Textarea, FieldLabel } from "../components/ui";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "../components/ui/Icons";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          message: `Contact Us (${formData.email}): ${formData.message}`,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white">
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-10 sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#1d4ed8]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#0f172a]">Contact Us</li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold text-[#0f172a]">
            Contact the desk.
          </h1>
          <p className="mt-2 max-w-[580px] text-[15px] text-[#475569]">
            Reach {SITE.tagline} directly for admission inquiries, BSCC code
            verification, or corrections to listed records.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Card tone="navy" className="lg:col-span-5 space-y-6" padding="p-7 sm:p-8">
              <div>
                <span className="eyebrow-dark">Direct details</span>
                <h2 className="mt-3 font-display text-[22px] font-bold text-white">
                  {SITE.name}
                </h2>
                <p className="mt-1 font-mono-num text-[11px] uppercase tracking-[0.08em] text-[#94a3b8]">
                  {SITE.tagline}
                </p>
              </div>
              <div className="space-y-4 border-t border-white/15 pt-5 text-[14px] text-[#cbd5e1]">
                <p className="flex items-start gap-3">
                  <PhoneIcon size={16} className="mt-0.5 text-[#3b82f6] shrink-0" />
                  <span>
                    <strong className="block text-white">Phone &amp; WhatsApp</strong>
                    <a href={SITE.phoneHref} className="font-mono-num hover:text-white">
                      {SITE.phone}
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <MailIcon size={16} className="mt-0.5 text-[#3b82f6] shrink-0" />
                  <span>
                    <strong className="block text-white">Email</strong>
                    <a href={`mailto:${SITE.email}`} className="hover:text-white break-all">
                      {SITE.email}
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPinIcon size={16} className="mt-0.5 text-[#3b82f6] shrink-0" />
                  <span>
                    <strong className="block text-white">Office</strong>
                    {SITE.address}
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <ClockIcon size={16} className="mt-0.5 text-[#3b82f6] shrink-0" />
                  <span>
                    <strong className="block text-white">Working hours</strong>
                    {SITE.hours}
                  </span>
                </p>
              </div>
            </Card>

            <div className="lg:col-span-7 overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
              <div className="bg-[#0f172a] px-6 py-4 text-white">
                <h2 className="font-display text-[18px] font-bold text-white">
                  Send a message
                </h2>
              </div>
              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div
                    role="status"
                    className="rounded-[6px] border border-[#bbf7d0] bg-[#f0fdf4] p-8 text-center text-[#166534]"
                  >
                    <CheckCircleIcon size={34} className="mx-auto mb-2" />
                    <p className="text-[15.5px] font-semibold">
                      Message received. We will reply {SITE.callbackPromise}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <FieldLabel htmlFor="ct-name" required>
                        Your name
                      </FieldLabel>
                      <Input
                        id="ct-name"
                        type="text"
                        name="name"
                        placeholder="Full name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="ct-email" required>
                          Email address
                        </FieldLabel>
                        <Input
                          id="ct-email"
                          type="email"
                          name="email"
                          placeholder="name@example.com"
                          required
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                      <div>
                        <FieldLabel htmlFor="ct-phone" required>
                          Mobile number
                        </FieldLabel>
                        <Input
                          id="ct-phone"
                          type="tel"
                          name="phone"
                          placeholder="10-digit number"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="font-mono-num"
                        />
                      </div>
                    </div>
                    <div>
                      <FieldLabel htmlFor="ct-msg" required>
                        Your message
                      </FieldLabel>
                      <Textarea
                        id="ct-msg"
                        name="message"
                        placeholder="Tell us which college, exam, or BSCC query you need help with."
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>
                    <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
                      {loading ? "Sending..." : "Send message"}
                      {!loading && <ArrowRightIcon size={15} />}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
