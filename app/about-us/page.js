"use client";

import Link from "next/link";
import { Container, Card } from "../components/ui";
import { ChevronLeftIcon, CheckCircleIcon, PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from "../components/ui/Icons";

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium text-[#011845]">
            About RG Arnav Edu Consultancy
          </h1>
          <p className="mt-2.5 max-w-[680px] text-[15px] text-[#52525c]">
            Empowering students across India—especially from Bihar—with verified
            information on colleges, entrance exams, and financial aid.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card tone="ice">
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#004ce5]">01</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Our Mission</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#1e3a5f]">
              To empower students across India, especially from Bihar, with authentic information about colleges, courses, exams, and scholarships. We believe every student deserves access to quality education guidance regardless of their financial background.
            </p>
          </Card>

          <Card>
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#004ce5]">02</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Who We Are</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#3a3f4a]">
              RG ARNAV EDU CONSULTANCY was founded in 2024 by a team of education counselors with over 10 years of combined experience. We have helped over 1,000+ students secure admissions in their dream colleges across India across Engineering, Medical, Management, Law, Commerce, Arts, and professional courses.
            </p>
          </Card>

          <Card>
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#004ce5]">03</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">What We Do</h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#3a3f4a]">
              {[
                "Complete college and course information",
                "Free admission guidance and counseling",
                "Bihar Student Credit Card scheme assistance",
                "College comparison tools for informed decisions",
                "Entrance exam updates (NEET, JEE, CAT, BITSAT)",
                "Scholarship information and application support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="mt-0.5 shrink-0 text-[#004ce5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="subtle">
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#004ce5]">04</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Our Commitment</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#3a3f4a]">
              We are committed to providing accurate, up-to-date information from official sources (UGC, AICTE, NTA, College websites). We never share your personal data with unauthorized third parties. All counseling services are completely free for students from economically weaker sections.
            </p>
          </Card>

          <Card tone="dark" className="lg:col-span-2">
            <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#7cc4ff]">05</p>
            <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-white">Contact Information</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[14px] text-white/85">
              <p className="flex items-start gap-2.5"><PhoneIcon size={16} className="mt-0.5 text-[#7cc4ff] shrink-0" /><span><strong>Phone / WhatsApp</strong><br />+91-8809976942</span></p>
              <p className="flex items-start gap-2.5"><MailIcon size={16} className="mt-0.5 text-[#7cc4ff] shrink-0" /><span><strong>Email</strong><br />rgarnaveducons@gmail.com</span></p>
              <p className="flex items-start gap-2.5"><MapPinIcon size={16} className="mt-0.5 text-[#7cc4ff] shrink-0" /><span><strong>Office Address</strong><br />Begusarai, Bihar – 851117</span></p>
              <p className="flex items-start gap-2.5"><ClockIcon size={16} className="mt-0.5 text-[#7cc4ff] shrink-0" /><span><strong>Working Hours</strong><br />Mon – Sat, 10 AM – 7 PM</span></p>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
