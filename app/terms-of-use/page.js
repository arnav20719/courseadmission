"use client";

import Link from "next/link";
import { Container, Card } from "../components/ui";
import { ChevronLeftIcon } from "../components/ui/Icons";

const CLAUSES = [
  { num: "01", title: "Acceptance of Terms", body: "By accessing and using this website, you agree to be bound by these Terms of Use." },
  { num: "02", title: "Use of Information", body: "The information provided on this website is for general guidance purposes only. Always verify details from official college and exam websites before making decisions." },
  { num: "03", title: "No Guarantee", body: "We do not guarantee admission to any college or success in any exam. Our services are limited to providing guidance and information." },
  { num: "04", title: "User Responsibilities", body: "You agree to provide accurate information in all forms. Misuse of our contact forms or providing false information may result in blocking access." },
  { num: "05", title: "Intellectual Property", body: "All content on this website, including text, graphics, logos, and code, is the property of RG ARNAV EDU CONSULTANCY and is protected by copyright laws." },
  { num: "06", title: "Limitation of Liability", body: "RG ARNAV EDU CONSULTANCY is not liable for any loss or damage arising from your use of this website or reliance on any information provided." },
  { num: "07", title: "Changes to Terms", body: "We may update these terms at any time. Continued use of the website constitutes acceptance of the updated terms." },
  { num: "08", title: "Contact Us", body: "For questions about these Terms, contact us at support@rgarnav.com or call +91-8926078461." },
];

export default function TermsOfUsePage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <Container size="narrow">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
          <ChevronLeftIcon size={15} /> Back to Home
        </Link>
        <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,2.75rem)] font-medium text-[#011845]">
          Terms of Use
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
