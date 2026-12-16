"use client";

import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ChevronLeftIcon } from "../components/ui/Icons";

export default function CATPage() {
  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#004ce5]">
            &lt; Management Entrance Exam · 2026 &gt;
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.12] text-[#011845]">
            CAT 2026 – Common Admission Test
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#52525c]">
            Complete guide for CAT 2026 — India&apos;s most prestigious MBA entrance
            exam for IIMs and top B-schools.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Exam Date", val: "November 2026", sub: "Last week of November" },
              { label: "Registration", val: "Aug – Sep 2026", sub: "Online registration" },
              { label: "Total Marks", val: "198 Marks", sub: "66 questions (+3 / -1)" },
              { label: "Duration", val: "2 Hours", sub: "40 minutes per section" },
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
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-[14px]">
              <div><strong className="text-[#011845]">VARC</strong><p className="mt-1 text-[#3a3f4a]">Reading Comprehension, Para Jumbles, Vocabulary</p></div>
              <div><strong className="text-[#011845]">DILR</strong><p className="mt-1 text-[#3a3f4a]">Data Tables, Graphs, Puzzles, Seating Arrangement</p></div>
              <div><strong className="text-[#011845]">QA</strong><p className="mt-1 text-[#3a3f4a]">Arithmetic, Algebra, Geometry, Number System</p></div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Eligibility</h2>
              <p className="mt-3 text-[14px] text-[#3a3f4a]">Bachelor&apos;s degree with 50% marks (45% for SC/ST/PwD)</p>
              <p className="mt-1.5 text-[14px] text-[#52525c]">Final year students can apply · No age limit</p>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">Top IIMs</h2>
              <p className="mt-3 text-[14px] text-[#3a3f4a]">
                IIM Ahmedabad, IIM Bangalore, IIM Calcutta, IIM Lucknow, IIM Kozhikode, IIM Indore, IIM Mumbai
              </p>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e4e4e4] bg-[#fafaf9] p-6">
            <p className="text-[15px] font-medium text-[#011845]">Need help shortlisting B-schools matching your profile?</p>
            <Button href="/counselling" variant="primary">Talk to MBA Advisor</Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
