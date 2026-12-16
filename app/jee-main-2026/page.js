"use client";

import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ChevronLeftIcon, ExternalLinkIcon } from "../components/ui/Icons";

export default function JEEMainPage() {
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
            JEE Main 2026 – Joint Entrance Examination
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#52525c]">
            Complete guide for JEE Main 2026 — India&apos;s largest engineering
            entrance exam for NITs, IIITs, and GFTIs.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Session 1", val: "January 2026", sub: "First week of January" },
              { label: "Session 2", val: "April 2026", sub: "First week of April" },
              { label: "Exam Mode", val: "CBT Online", sub: "Computer Based Test" },
              { label: "Total Marks", val: "300 Marks", sub: "75 Questions · 3 Hours" },
            ].map((item) => (
              <Card key={item.label} tone="subtle">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#004ce5]">{item.label}</p>
                <p className="mt-2 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#52525c]">{item.sub}</p>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Registration Period</h2>
              <p className="mt-3 text-[14px] text-[#3a3f4a]"><strong>Session 1:</strong> November – December 2025</p>
              <p className="mt-1.5 text-[14px] text-[#3a3f4a]"><strong>Session 2:</strong> February – March 2026</p>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Exam Pattern</h2>
              <p className="mt-3 text-[14px] text-[#3a3f4a]">Subjects: Physics, Chemistry, Mathematics (25 questions each)</p>
              <p className="mt-1.5 text-[14px] text-[#3a3f4a]">Marking: +4 for correct, -1 for incorrect · Duration: 3 hours</p>
            </Card>
          </div>

          <Card tone="ice">
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Syllabus</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-[14px]">
              <div><strong className="text-[#011845]">Physics</strong><p className="mt-1 text-[#3a3f4a]">Mechanics, Thermodynamics, Electrodynamics, Optics, Modern Physics</p></div>
              <div><strong className="text-[#011845]">Chemistry</strong><p className="mt-1 text-[#3a3f4a]">Physical Chemistry, Organic Chemistry, Inorganic Chemistry</p></div>
              <div><strong className="text-[#011845]">Mathematics</strong><p className="mt-1 text-[#3a3f4a]">Algebra, Calculus, Coordinate Geometry, Trigonometry, Vectors</p></div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Eligibility</h2>
              <ul className="mt-3 space-y-1.5 text-[14px] text-[#3a3f4a]">
                <li>10+2 with Physics, Chemistry, Mathematics (PCM)</li>
                <li>Minimum 75% marks (65% for SC/ST) or top 20 percentile</li>
                <li>No age limit (class 12 passed in 2024, 2025, or 2026)</li>
              </ul>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Participating Institutes &amp; Top NITs</h2>
              <p className="mt-3 text-[14px] text-[#3a3f4a]">31 NITs + 26 IIITs + 33 GFTIs + 19 IITs (for JEE Advanced qualification)</p>
              <p className="mt-2 text-[14px] text-[#52525c]">Top NITs: NIT Trichy, NIT Surathkal, NIT Warangal, NIT Calicut, NIT Rourkela, NIT Durgapur, NIT Patna</p>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e4e4e4] bg-[#fafaf9] p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#616161]">Official Portal</p>
              <a href="https://jeemain.nta.nic.in" target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#004ce5] hover:underline">
                jeemain.nta.nic.in <ExternalLinkIcon size={14} />
              </a>
            </div>
            <Button href="/counselling" variant="primary">Get Admission Guidance</Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
