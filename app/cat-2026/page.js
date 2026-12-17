"use client";

import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ChevronLeftIcon } from "../components/ui/Icons";

export default function CATPage() {
  return (
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
            Management Entrance Exam · 2026
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.12] text-[#162120]">
            CAT 2026 – Common Admission Test.
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#4b5856]">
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
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">{item.label}</p>
                <p className="mt-2 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#4b5856]">{item.sub}</p>
              </Card>
            ))}
          </div>

          <Card tone="ice">
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#082e2b]">Syllabus</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-[14px]">
              <div><strong className="text-[#082e2b]">VARC</strong><p className="mt-1 text-[#4b5856]">Reading Comprehension, Para Jumbles, Vocabulary</p></div>
              <div><strong className="text-[#082e2b]">DILR</strong><p className="mt-1 text-[#4b5856]">Data Tables, Graphs, Puzzles, Seating Arrangement</p></div>
              <div><strong className="text-[#082e2b]">QA</strong><p className="mt-1 text-[#4b5856]">Arithmetic, Algebra, Geometry, Number System</p></div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Eligibility</h2>
              <p className="mt-3 text-[14px] text-[#4b5856]">Bachelor&apos;s degree with 50% marks (45% for SC/ST/PwD)</p>
              <p className="mt-1.5 text-[14px] text-[#4b5856]">Final year students can apply · No age limit</p>
            </Card>
            <Card>
              <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">Top IIMs</h2>
              <p className="mt-3 text-[14px] text-[#4b5856]">
                IIM Ahmedabad, IIM Bangalore, IIM Calcutta, IIM Lucknow, IIM Kozhikode, IIM Indore, IIM Mumbai
              </p>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e3ddd1] bg-white p-6">
            <p className="text-[15px] font-medium text-[#162120]">Need help shortlisting B-schools matching your profile?</p>
            <Button href="/counselling" variant="primary">Talk to MBA Advisor</Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
