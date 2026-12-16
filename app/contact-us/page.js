"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Card, Button, Input, Textarea, FieldLabel } from "../components/ui";
import { ChevronLeftIcon, PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CheckCircleIcon, ArrowRightIcon } from "../components/ui/Icons";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setLoading(false);
    setFormData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium text-[#011845]">
            Contact Us
          </h1>
          <p className="mt-2 text-[15px] text-[#52525c]">
            We are here to help you with your admission journey.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Card tone="dark" className="lg:col-span-5 space-y-6" padding="p-7 sm:p-9">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7cc4ff]">
                  Get in Touch
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-[24px] font-semibold text-white">
                  CourseAdmission Desk
                </h2>
              </div>
              <div className="space-y-4 text-[14px] text-white/85">
                <p className="flex items-start gap-3">
                  <PhoneIcon size={17} className="mt-0.5 text-[#7cc4ff] shrink-0" />
                  <span>
                    <strong className="block text-white">Phone &amp; WhatsApp</strong>
                    <a href="tel:+918809976942" className="hover:underline">+91-8809976942</a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <MailIcon size={17} className="mt-0.5 text-[#7cc4ff] shrink-0" />
                  <span>
                    <strong className="block text-white">Email</strong>
                    <a href="mailto:rgarnaveducons@gmail.com" className="hover:underline break-all">rgarnaveducons@gmail.com</a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPinIcon size={17} className="mt-0.5 text-[#7cc4ff] shrink-0" />
                  <span>
                    <strong className="block text-white">Office Address</strong>
                    RG ARNAV EDU CONSULTANCY, Begusarai, Bihar – 851117
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <ClockIcon size={17} className="mt-0.5 text-[#7cc4ff] shrink-0" />
                  <span>
                    <strong className="block text-white">Working Hours</strong>
                    Mon–Sat, 10:00 AM – 7:00 PM
                  </span>
                </p>
              </div>
            </Card>

            <Card className="lg:col-span-7 border-t-4 border-t-[#004ce5]" padding="p-7 sm:p-9">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845] mb-5">
                Send Us a Message
              </h2>
              {submitted ? (
                <div role="status" className="border border-[#bbf7d0] bg-[#dcfce7] p-8 text-center text-[#006624]">
                  <CheckCircleIcon size={36} className="mx-auto mb-2" />
                  <p className="text-[16px] font-semibold">Thank you! We will get back to you within 24 hours.</p>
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
