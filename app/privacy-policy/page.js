"use client";

import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card } from "../components/ui";
import { ChevronLeftIcon } from "../components/ui/Icons";

const CLAUSES = [
  { num: "01", title: "Information We Collect", body: "We collect information you provide directly to us, including your name, phone number, email address, course interest, and college preferences when you fill out forms on our website." },
  { num: "02", title: "How We Use Your Information", body: "We use your information to provide admission guidance, connect you with colleges, send you important updates about exams and admissions, and improve our services." },
  { num: "03", title: "Data Sharing", body: "We do not sell your personal data. We may share your information only with colleges you have shown interest in, strictly for admission purposes." },
  { num: "04", title: "Data Security", body: "We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or misuse." },
  { num: "05", title: "Your Rights", body: `You have the right to access, correct, or delete your personal data. Contact us at ${SITE.email} for any data-related requests.` },
  { num: "06", title: "Cookies", body: "We use cookies to improve your browsing experience. You can disable cookies in your browser settings." },
  { num: "07", title: "Contact Us", body: `If you have any questions about this Privacy Policy, contact us at ${SITE.email} or call ${SITE.phone}.` },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#faf7f2] py-12 sm:py-16">
      <Container size="narrow">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline">
          <ChevronLeftIcon size={15} /> Back to Home
        </Link>
        <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,2.75rem)] font-semibold text-[#162120]">
          Privacy Policy
        </h1>
        <p className="mt-1.5 text-[13px] font-medium uppercase tracking-[0.06em] text-[#62706e]">
          Last Updated: May 2026
        </p>

        <Card className="mt-8 divide-y divide-[#e3ddd1]" padding="p-6 sm:p-8">
          {CLAUSES.map((c) => (
            <section key={c.num} className="py-5 first:pt-0 last:pb-0">
              <p className="font-[var(--font-mono)] text-[11.5px] font-semibold text-[#0f5c56]">{c.num}</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">{c.title}</h2>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#4b5856]">{c.body}</p>
            </section>
          ))}
        </Card>
      </Container>
    </div>
  );
}
