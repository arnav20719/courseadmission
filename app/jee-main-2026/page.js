"use client";

import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ChevronLeftIcon, ExternalLinkIcon } from "../components/ui/Icons";

export default function JEEMainPage() {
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
            JEE Main 2026 – Joint Entrance Examination.
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#4b5856]">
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
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">{item.label}</p>
                <p className="mt-2 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#4b5856]">{item.sub}</p>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Registration Period</h2>
              <p className="mt-3 text-[14px] text-[#4b5856]"><strong>Session 1:</strong> November – December 2025</p>
              <p className="mt-1.5 text-[14px] text-[#4b5856]"><strong>Session 2:</strong> February – March 2026</p>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Exam Pattern</h2>
              <p className="mt-3 text-[14px] text-[#4b5856]">Subjects: Physics, Chemistry, Mathematics (25 questions each)</p>
              <p className="mt-1.5 text-[14px] text-[#4b5856]">Marking: +4 for correct, -1 for incorrect · Duration: 3 hours</p>
            </Card>
          </div>

          <Card tone="ice">
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#082e2b]">Syllabus</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-[14px]">
              <div><strong className="text-[#082e2b]">Physics</strong><p className="mt-1 text-[#4b5856]">Mechanics, Thermodynamics, Electrodynamics, Optics, Modern Physics</p></div>
              <div><strong className="text-[#082e2b]">Chemistry</strong><p className="mt-1 text-[#4b5856]">Physical Chemistry, Organic Chemistry, Inorganic Chemistry</p></div>
              <div><strong className="text-[#082e2b]">Mathematics</strong><p className="mt-1 text-[#4b5856]">Algebra, Calculus, Coordinate Geometry, Trigonometry, Vectors</p></div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Eligibility</h2>
              <ul className="mt-3 space-y-1.5 text-[14px] text-[#4b5856]">
                <li>10+2 with Physics, Chemistry, Mathematics (PCM)</li>
                <li>Minimum 75% marks (65% for SC/ST) or top 20 percentile</li>
                <li>No age limit (class 12 passed in 2024, 2025, or 2026)</li>
              </ul>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Participating Institutes &amp; Top NITs</h2>
              <p className="mt-3 text-[14px] text-[#4b5856]">31 NITs + 26 IIITs + 33 GFTIs + 23 IITs (for JEE Advanced qualification)</p>
              <p className="mt-2 text-[14px] text-[#4b5856]">Top NITs: NIT Trichy, NIT Surathkal, NIT Warangal, NIT Calicut, NIT Rourkela, NIT Durgapur, NIT Patna</p>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e3ddd1] bg-white p-6">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">Official Portal</p>
              <a href="https://jeemain.nta.nic.in" target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#0f5c56] hover:underline">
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
