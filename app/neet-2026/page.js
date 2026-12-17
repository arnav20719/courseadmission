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
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          stream: "Medical (MBBS)",
          message: `NEET 2026 Query (${formData.email || "No email"}): ${formData.query}`,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", phone: "", email: "", query: "" });
      }
    } catch {
      // keep silent
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
            Medical Entrance Exam · 2026
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.12] text-[#162120]">
            NEET 2026 – National Eligibility cum Entrance Test.
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] text-[#4b5856]">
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
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">{item.label}</p>
                <p className="mt-2 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#4b5856]">{item.sub}</p>
              </Card>
            ))}
          </div>

          <Card>
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">NEET 2026 Exam Pattern</h2>
            <div className="mt-4 overflow-x-auto rounded-lg border border-[#e3ddd1]">
              <table className="w-full border-collapse text-left text-[14px]">
                <tbody className="divide-y divide-[#e3ddd1]">
                  <tr><th className="w-48 bg-[#faf7f2] p-3.5 font-semibold text-[#162120]">Subjects</th><td className="p-3.5">Physics (45), Chemistry (45), Biology (90)</td></tr>
                  <tr><th className="bg-[#faf7f2] p-3.5 font-semibold text-[#162120]">Total Questions</th><td className="p-3.5">180 Questions</td></tr>
                  <tr><th className="bg-[#faf7f2] p-3.5 font-semibold text-[#162120]">Total Marks</th><td className="p-3.5">720 Marks</td></tr>
                  <tr><th className="bg-[#faf7f2] p-3.5 font-semibold text-[#162120]">Marking Scheme</th><td className="p-3.5">+4 for correct, -1 for incorrect</td></tr>
                  <tr><th className="bg-[#faf7f2] p-3.5 font-semibold text-[#162120]">Duration</th><td className="p-3.5">3 hours 20 minutes</td></tr>
                </tbody>
              </table>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card tone="ice">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#082e2b]">Syllabus (Class 11 &amp; 12)</h2>
              <ul className="mt-4 space-y-3 text-[14px] text-[#162120]">
                <li><strong>Physics:</strong> Mechanics, Thermodynamics, Optics, Electricity &amp; Magnetism, Modern Physics</li>
                <li><strong>Chemistry:</strong> Physical, Organic, Inorganic – Periodic Table, Chemical Bonding, Hydrocarbons</li>
                <li><strong>Biology:</strong> Botany (Plant Kingdom, Genetics, Ecology) + Zoology (Human Physiology, Reproduction)</li>
              </ul>
            </Card>
            <Card tone="subtle">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Eligibility Criteria</h2>
              <ul className="mt-4 space-y-2 text-[14px] text-[#4b5856]">
                {[
                  "Indian citizens, NRIs, OCIs, PIOs, Foreign Nationals can apply",
                  "Minimum age: 17 years as on December 31, 2026",
                  "No upper age limit (per latest NMC guidelines)",
                  "10+2 with Physics, Chemistry, Biology/Biotechnology",
                  "Minimum marks: 50% General, 40% SC/ST/OBC, 45% PwD",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircleIcon size={16} className="mt-0.5 shrink-0 text-[#0f5c56]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card>
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Top Medical Colleges in India</h2>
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
                <div key={name} className="rounded-lg border border-[#e3ddd1] bg-[#faf7f2] p-3.5">
                  <p className="font-semibold text-[#162120]">{name}</p>
                  <p className="mt-1 text-[12.5px] text-[#0f5c56] font-medium">Cutoff: {cut}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-t-4 border-t-[#0f5c56]">
            <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Have Questions About NEET 2026?</h2>
            <p className="mt-1 mb-5 text-[14px] text-[#4b5856]">Fill the form below and our expert counsellors will guide you.</p>
            {submitted ? (
              <div className="rounded-lg border border-[#bbf7d0] bg-[#dcfce7] p-5 text-center text-[#166534] font-semibold">
                Thank you! Our counsellor will contact you within 24 hours.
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
