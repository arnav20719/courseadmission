"use client";

import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ChevronLeftIcon, ExternalLinkIcon } from "../components/ui/Icons";

export default function BITSATPage() {
  return (
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
            Engineering Entrance Exam · 2026
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.12] text-[#162120]">
            BITSAT 2026 – BITS Admission Test.
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#4b5856]">
            Complete guide for BITSAT 2026 — entrance exam for BITS Pilani,
            BITS Goa, and BITS Hyderabad campuses.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Session 1", val: "May 2026", sub: "Third week of May" },
              { label: "Session 2", val: "June 2026", sub: "Third week of June" },
              { label: "Registration", val: "Jan – Mar 2026", sub: "Online mode" },
              { label: "Pattern", val: "450 Marks", sub: "130 Questions · 3 Hours (+3/-1)" },
            ].map((item) => (
              <Card key={item.label} tone="subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">{item.label}</p>
                <p className="mt-2 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#4b5856]">{item.sub}</p>
              </Card>
            ))}
          </div>

          <Card tone="ice">
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#082e2b]">Syllabus</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[14px]">
              <div><strong className="text-[#082e2b]">Physics &amp; Chemistry</strong><p className="mt-1 text-[#4b5856]">Class 11 and 12 NCERT syllabus</p></div>
              <div><strong className="text-[#082e2b]">Mathematics</strong><p className="mt-1 text-[#4b5856]">Algebra, Calculus, Trigonometry, Coordinate Geometry</p></div>
              <div><strong className="text-[#082e2b]">English</strong><p className="mt-1 text-[#4b5856]">Grammar, Vocabulary, Reading Comprehension</p></div>
              <div><strong className="text-[#082e2b]">Logical Reasoning</strong><p className="mt-1 text-[#4b5856]">Puzzles, Data Sufficiency, Blood Relations</p></div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Eligibility</h2>
              <ul className="mt-3 space-y-1.5 text-[14px] text-[#4b5856]">
                <li>10+2 with Physics, Chemistry, Mathematics (PCM)</li>
                <li>Minimum 75% aggregate in PCM (60% for SC/ST/PwD)</li>
                <li>At least 75% marks in each of Physics, Chemistry, Mathematics</li>
                <li>Class 12 passed in 2025 or 2026</li>
              </ul>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Previous Year Cutoffs (Out of 450)</h2>
              <div className="mt-3 divide-y divide-[#e3ddd1] text-[14px]">
                <div className="flex justify-between py-2"><span>BITS Pilani (Pilani Campus)</span><strong className="text-[#0f5c56]">350 – 380</strong></div>
                <div className="flex justify-between py-2"><span>BITS Pilani (Goa Campus)</span><strong className="text-[#0f5c56]">320 – 350</strong></div>
                <div className="flex justify-between py-2"><span>BITS Pilani (Hyderabad Campus)</span><strong className="text-[#0f5c56]">310 – 340</strong></div>
              </div>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e3ddd1] bg-white p-6">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">Official Website</p>
              <a href="https://bitsadmission.com" target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#0f5c56] hover:underline">
                bitsadmission.com <ExternalLinkIcon size={14} />
              </a>
            </div>
            <Button href="/counselling" variant="primary">Get Free Guidance</Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
