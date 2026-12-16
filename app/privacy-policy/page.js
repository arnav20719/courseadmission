"use client";

import Link from "next/link";
import { Container, Card } from "../components/ui";
import { ChevronLeftIcon } from "../components/ui/Icons";

const CLAUSES = [
  { num: "01", title: "Information We Collect", body: "We collect information you provide directly to us, including your name, phone number, email address, course interest, and college preferences when you fill out forms on our website." },
  { num: "02", title: "How We Use Your Information", body: "We use your information to provide admission guidance, connect you with colleges, send you important updates about exams and admissions, and improve our services." },
  { num: "03", title: "Data Sharing", body: "We do not sell your personal data. We may share your information only with colleges you have shown interest in, strictly for admission purposes." },
  { num: "04", title: "Data Security", body: "We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or misuse." },
  { num: "05", title: "Your Rights", body: "You have the right to access, correct, or delete your personal data. Contact us at support@rgarnav.com for any data-related requests." },
  { num: "06", title: "Cookies", body: "We use cookies to improve your browsing experience. You can disable cookies in your browser settings." },
  { num: "07", title: "Contact Us", body: "If you have any questions about this Privacy Policy, contact us at support@rgarnav.com or call +91-8926078461." },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <Container size="narrow">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
          <ChevronLeftIcon size={15} /> Back to Home
        </Link>
        <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,2.75rem)] font-medium text-[#011845]">
          Privacy Policy
        </h1>
        <p className="mt-1.5 text-[13px] font-medium uppercase tracking-[0.06em] text-[#616161]">
          Last Updated: May 2026
        </p>

        <Card className="mt-8 divide-y divide-[#e4e4e4]" padding="p-6 sm:p-8">
          {CLAUSES.map((c) => (
            <section key={c.num} className="py-5 first:pt-0 last:pb-0">
              <p className="font-[var(--font-mono)] text-[11px] font-semibold text-[#004ce5]">{c.num}</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">{c.title}</h2>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#3a3f4a]">{c.body}</p>
            </section>
          ))}
        </Card>
      </Container>
    </div>
  );
}
