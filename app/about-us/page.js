"use client";

import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card } from "../components/ui";
import { ChevronLeftIcon, CheckCircleIcon, PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from "../components/ui/Icons";

export default function AboutUsPage() {
  return (
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-semibold text-[#162120]">
            About {SITE.tagline}.
          </h1>
          <p className="mt-2.5 max-w-[680px] text-[15px] text-[#4b5856]">
            Empowering students across India—especially from Bihar—with clear
            information on colleges, entrance exams, and financial aid.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card tone="ice">
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#0f5c56]">01</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#082e2b]">Our Mission</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4b5856]">
              To empower students across India, especially from Bihar, with authentic information about colleges, courses, exams, and scholarships. We believe every student deserves clear education guidance regardless of financial background.
            </p>
          </Card>

          <Card>
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#0f5c56]">02</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Who We Are</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4b5856]">
              {SITE.tagline} helps Class 12 students and parents compare colleges across Engineering, Medical, Management, Law, Commerce, Arts, Pharmacy, and professional degrees across India.
            </p>
          </Card>

          <Card>
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#0f5c56]">03</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">What We Do</h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#4b5856]">
              {[
                "Complete college and course directory",
                "Free admission guidance and counselling",
                "Bihar Student Credit Card scheme assistance",
                "College comparison tools for informed decisions",
                "Entrance exam updates (NEET, JEE, CAT, BITSAT)",
                "Scholarship information and application guidance",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="mt-0.5 shrink-0 text-[#0f5c56]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="subtle">
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#0f5c56]">04</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Our Commitment</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4b5856]">
              We aim to keep institutional records structured and transparent from public datasets (AISHE, NAAC, BSCC portal, NTA, and college disclosures) and never share student enquiry details with unauthorized parties.
            </p>
          </Card>

          <Card tone="teal" className="lg:col-span-2">
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#fcd34d]">05</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-white">Contact Information</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[14px] text-white/90">
              <p className="flex items-start gap-2.5"><PhoneIcon size={16} className="mt-0.5 text-[#fcd34d] shrink-0" /><span><strong>Phone / WhatsApp</strong><br />{SITE.phone}</span></p>
              <p className="flex items-start gap-2.5"><MailIcon size={16} className="mt-0.5 text-[#fcd34d] shrink-0" /><span><strong>Email</strong><br />{SITE.email}</span></p>
              <p className="flex items-start gap-2.5"><MapPinIcon size={16} className="mt-0.5 text-[#fcd34d] shrink-0" /><span><strong>Office Address</strong><br />Begusarai, Bihar – 851117</span></p>
              <p className="flex items-start gap-2.5"><ClockIcon size={16} className="mt-0.5 text-[#fcd34d] shrink-0" /><span><strong>Working Hours</strong><br />Mon – Sat, 10 AM – 7 PM</span></p>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
