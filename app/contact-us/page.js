"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card, Button, Input, Textarea, FieldLabel } from "../components/ui";
import { ChevronLeftIcon, PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CheckCircleIcon, ArrowRightIcon } from "../components/ui/Icons";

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
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-semibold text-[#162120]">
            Contact us.
          </h1>
          <p className="mt-2 text-[15px] text-[#4b5856]">
            We are here to help you with your admission journey.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Card tone="teal" className="lg:col-span-5 space-y-6" padding="p-7 sm:p-9">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#fcd34d]">
                  Get in Touch
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-[24px] font-semibold text-white">
                  {SITE.name} Desk
                </h2>
              </div>
              <div className="space-y-4 text-[14px] text-white/90">
                <p className="flex items-start gap-3">
                  <PhoneIcon size={17} className="mt-0.5 text-[#fcd34d] shrink-0" />
                  <span>
                    <strong className="block text-white">Phone &amp; WhatsApp</strong>
                    <a href={SITE.phoneHref} className="hover:underline">{SITE.phone}</a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <MailIcon size={17} className="mt-0.5 text-[#fcd34d] shrink-0" />
                  <span>
                    <strong className="block text-white">Email</strong>
                    <a href={`mailto:${SITE.email}`} className="hover:underline break-all">{SITE.email}</a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPinIcon size={17} className="mt-0.5 text-[#fcd34d] shrink-0" />
                  <span>
                    <strong className="block text-white">Office Address</strong>
                    {SITE.tagline}, Begusarai, Bihar – 851117
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <ClockIcon size={17} className="mt-0.5 text-[#fcd34d] shrink-0" />
                  <span>
                    <strong className="block text-white">Working Hours</strong>
                    Mon–Sat, 10:00 AM – 7:00 PM
                  </span>
                </p>
              </div>
            </Card>

            <Card className="lg:col-span-7 border-t-4 border-t-[#0f5c56]" padding="p-7 sm:p-9">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120] mb-5">
                Send Us a Message
              </h2>
              {submitted ? (
                <div role="status" className="rounded-xl border border-[#bbf7d0] bg-[#dcfce7] p-8 text-center text-[#166534]">
                  <CheckCircleIcon size={36} className="mx-auto mb-2" />
                  <p className="text-[16px] font-semibold">Thank you! We will get back to you {SITE.callbackPromise}.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <FieldLabel htmlFor="ct-name" required>Your Name</FieldLabel>
                    <Input id="ct-name" type="text" name="name" placeholder="Your Name *" required value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="ct-email" required>Email Address</FieldLabel>
                      <Input id="ct-email" type="email" name="email" placeholder="Email Address *" required value={formData.email} onChange={handleChange} />
                    </div>
                    <div>
                      <FieldLabel htmlFor="ct-phone" required>Mobile Number</FieldLabel>
                      <Input id="ct-phone" type="tel" name="phone" placeholder="Mobile Number *" required value={formData.phone} onChange={handleChange} />
                    </div>
                  </div>
                  <div>
                    <FieldLabel htmlFor="ct-msg" required>Your Message</FieldLabel>
                    <Textarea id="ct-msg" name="message" placeholder="Your Message *" required rows={4} value={formData.message} onChange={handleChange} />
                  </div>
                  <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
                    {loading ? "Sending..." : "Send Message"}
                    {!loading && <ArrowRightIcon size={15} />}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
