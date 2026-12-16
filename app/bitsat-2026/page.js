"use client";

import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ChevronLeftIcon, ExternalLinkIcon } from "../components/ui/Icons";

export default function BITSATPage() {
  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#004ce5]">
            &lt; Engineering Entrance Exam · 2026 &gt;
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.12] text-[#011845]">
            BITSAT 2026 – BITS Admission Test
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#52525c]">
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#004ce5]">{item.label}</p>
                <p className="mt-2 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#52525c]">{item.sub}</p>
              </Card>
            ))}
          </div>

          <Card tone="ice">
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Syllabus</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[14px]">
              <div><strong className="text-[#011845]">Physics &amp; Chemistry</strong><p className="mt-1 text-[#3a3f4a]">Class 11 and 12 NCERT syllabus</p></div>
              <div><strong className="text-[#011845]">Mathematics</strong><p className="mt-1 text-[#3a3f4a]">Algebra, Calculus, Trigonometry, Coordinate Geometry</p></div>
              <div><strong className="text-[#011845]">English</strong><p className="mt-1 text-[#3a3f4a]">Grammar, Vocabulary, Reading Comprehension</p></div>
              <div><strong className="text-[#011845]">Logical Reasoning</strong><p className="mt-1 text-[#3a3f4a]">Puzzles, Data Sufficiency, Blood Relations</p></div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Eligibility</h2>
              <ul className="mt-3 space-y-1.5 text-[14px] text-[#3a3f4a]">
                <li>10+2 with Physics, Chemistry, Mathematics (PCM)</li>
                <li>Minimum 75% aggregate in PCM (60% for SC/ST/PwD)</li>
                <li>At least 75% marks in each of Physics, Chemistry, Mathematics</li>
                <li>Class 12 passed in 2025 or 2026</li>
              </ul>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Previous Year Cutoffs (Out of 450)</h2>
              <div className="mt-3 divide-y divide-[#e4e4e4] text-[14px]">
                <div className="flex justify-between py-2"><span>BITS Pilani (Pilani Campus)</span><strong className="text-[#004ce5]">350 – 380</strong></div>
                <div className="flex justify-between py-2"><span>BITS Pilani (Goa Campus)</span><strong className="text-[#004ce5]">320 – 350</strong></div>
                <div className="flex justify-between py-2"><span>BITS Pilani (Hyderabad Campus)</span><strong className="text-[#004ce5]">310 – 340</strong></div>
              </div>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e4e4e4] bg-[#fafaf9] p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#616161]">Official Website</p>
              <a href="https://bitsadmission.com" target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#004ce5] hover:underline">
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
