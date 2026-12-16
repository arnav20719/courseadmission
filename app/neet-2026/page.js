"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Card, Button, Input, Textarea } from "../components/ui";
import { ChevronLeftIcon, CheckCircleIcon, ArrowRightIcon } from "../components/ui/Icons";

export default function NEETPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", query: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setLoading(false);
    setFormData({ name: "", phone: "", email: "", query: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#004ce5]">
            &lt; Medical Entrance Exam · 2026 &gt;
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.12] text-[#011845]">
            NEET 2026 – National Eligibility cum Entrance Test
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#52525c]">
            Complete guide for NEET 2026 — India&apos;s largest medical entrance exam
            for MBBS, BDS, BAMS, BHMS, and allied healthcare courses.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Exam Date", val: "May 2026", sub: "First Sunday of May (tentative)" },
              { label: "Application Period", val: "Feb – Mar 2026", sub: "Online registration opens Feb" },
              { label: "Mode of Exam", val: "Pen & Paper", sub: "Offline · 3 hrs 20 min" },
              { label: "Total Seats", val: "1,00,000+", sub: "MBBS + BDS + AYUSH + Nursing" },
            ].map((item) => (
              <Card key={item.label} tone="subtle">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#004ce5]">{item.label}</p>
                <p className="mt-2 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#52525c]">{item.sub}</p>
              </Card>
            ))}
          </div>

          <Card>
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">NEET 2026 Exam Pattern</h2>
            <div className="mt-4 overflow-x-auto border border-[#e4e4e4]">
              <table className="w-full border-collapse text-left text-[14px]">
                <tbody className="divide-y divide-[#e4e4e4]">
                  <tr><th className="w-48 bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">Subjects</th><td className="p-3.5">Physics (45), Chemistry (45), Biology (90)</td></tr>
                  <tr><th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">Total Questions</th><td className="p-3.5">180 Questions</td></tr>
                  <tr><th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">Total Marks</th><td className="p-3.5">720 Marks</td></tr>
                  <tr><th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">Marking Scheme</th><td className="p-3.5">+4 for correct, -1 for incorrect</td></tr>
                  <tr><th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">Duration</th><td className="p-3.5">3 hours 20 minutes</td></tr>
                </tbody>
              </table>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card tone="ice">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Syllabus (Class 11 &amp; 12)</h2>
              <ul className="mt-4 space-y-3 text-[14px] text-[#121212]">
                <li><strong>Physics:</strong> Mechanics, Thermodynamics, Optics, Electricity &amp; Magnetism, Modern Physics</li>
                <li><strong>Chemistry:</strong> Physical, Organic, Inorganic – Periodic Table, Chemical Bonding, Hydrocarbons</li>
                <li><strong>Biology:</strong> Botany (Plant Kingdom, Genetics, Ecology) + Zoology (Human Physiology, Reproduction)</li>
              </ul>
            </Card>
            <Card tone="subtle">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Eligibility Criteria</h2>
              <ul className="mt-4 space-y-2 text-[14px] text-[#3a3f4a]">
                {[
                  "Indian citizens, NRIs, OCIs, PIOs, Foreign Nationals can apply",
                  "Minimum age: 17 years as on December 31, 2026",
                  "No upper age limit (per latest NMC guidelines)",
                  "10+2 with Physics, Chemistry, Biology/Biotechnology",
                  "Minimum marks: 50% General, 40% SC/ST/OBC, 45% PwD",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircleIcon size={16} className="mt-0.5 shrink-0 text-[#004ce5]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card>
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Top Medical Colleges in India</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-[14px]">
              {[
                ["AIIMS Delhi", "99.99+ percentile"],
                ["CMC Vellore", "99.9+ percentile"],
                ["JIPMER Puducherry", "99.8+ percentile"],
                ["Maulana Azad Medical College", "99.8+ percentile"],
                ["KGMU Lucknow", "99.7+ percentile"],
                ["Grant Medical College Mumbai", "99.6+ percentile"],
                ["Army College of Medical Sciences", "99.5+ percentile"],
                ["GMC Chandigarh", "99.4+ percentile"],
              ].map(([name, cut]) => (
                <div key={name} className="border border-[#e4e4e4] bg-[#fafaf9] p-3.5">
                  <p className="font-semibold text-[#011845]">{name}</p>
                  <p className="mt-1 text-[12px] text-[#004ce5] font-medium">Cutoff: {cut}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-t-4 border-t-[#004ce5]">
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Have Questions About NEET 2026?</h2>
            <p className="mt-1 mb-5 text-[14px] text-[#52525c]">Fill the form below and our expert counselors will guide you.</p>
            {submitted ? (
              <div className="border border-[#bbf7d0] bg-[#dcfce7] p-5 text-center text-[#006624] font-semibold">
                Thank you! Our counselor will contact you within 24 hours.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Input type="text" name="name" placeholder="Your Name *" required value={formData.name} onChange={handleChange} />
                  <Input type="tel" name="phone" placeholder="Mobile Number *" required value={formData.phone} onChange={handleChange} />
                  <Input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
                </div>
                <Textarea name="query" placeholder="Your Question about NEET 2026..." rows={3} value={formData.query} onChange={handleChange} />
                <Button type="submit" disabled={loading} variant="primary" size="lg">
                  {loading ? "Submitting..." : "Submit Query"}
                  {!loading && <ArrowRightIcon size={15} />}
                </Button>
              </form>
            )}
          </Card>
        </Container>
      </section>
    </div>
  );
}
