"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card, Button, Input, Textarea, FieldLabel } from "../components/ui";
import { CheckCircleIcon, ArrowRightIcon } from "../components/ui/Icons";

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
    <div className="bg-white">
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-10 sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-[#1d4ed8]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/exams" className="hover:text-[#1d4ed8]">Exams</Link></li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#0f172a]">NEET 2026</li>
            </ol>
          </nav>
          <span className="eyebrow mt-4">Medical entrance · 2026</span>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            NEET UG 2026.
          </h1>
          <p className="mt-2.5 max-w-[660px] text-[15px] text-[#475569]">
            Exam pattern, eligibility, syllabus outline, and indicative reference
            colleges for MBBS, BDS, BAMS, BHMS, and nursing seats.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0]">
            {[
              { label: "Exam Date", val: "May 2026", sub: "First Sunday (tentative)" },
              { label: "Application", val: "Feb – Mar 2026", sub: "Online registration" },
              { label: "Mode", val: "Pen & Paper", sub: "Offline · 3h 20m" },
              { label: "Total Marks", val: "720", sub: "180 questions (+4 / -1)" },
            ].map((item) => (
              <div key={item.label} className="border-r border-b border-[#e2e8f0] bg-white p-5">
                <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1d4ed8]">{item.label}</p>
                <p className="mt-2 font-mono-num text-[21px] font-semibold text-[#0f172a]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#475569]">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto border border-[#e2e8f0]">
            <table className="w-full border-collapse text-left text-[14px]">
              <tbody className="divide-y divide-[#e2e8f0]">
                <tr><th className="w-48 bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Subjects</th><td className="p-4 text-[#475569]">Physics (45), Chemistry (45), Biology — Botany &amp; Zoology (90)</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Minimum Age</th><td className="p-4 text-[#475569]">17 years as of Dec 31, 2026; no upper age limit per NMC rules</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Qualification</th><td className="p-4 text-[#475569]">10+2 with PCB/Biotech · 50% General, 40% SC/ST/OBC, 45% PwD</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Reference Colleges</th><td className="p-4 text-[#475569]">AIIMS Delhi, CMC Vellore, JIPMER Puducherry, MAMC Delhi, KGMU Lucknow, GMC Mumbai, GMC Chandigarh</td></tr>
              </tbody>
            </table>
          </div>

          <Card tone="surface">
            <h2 className="font-display text-[20px] font-bold text-[#0f172a]">
              Ask about NEET 2026 counselling
            </h2>
            <p className="mt-1 mb-5 text-[14px] text-[#475569]">
              Leave your query and our team responds {SITE.callbackPromise}.
            </p>
            {submitted ? (
              <div role="status" className="flex items-center gap-2 rounded-[6px] border border-[#bbf7d0] bg-[#f0fdf4] p-5 text-[#166534] font-semibold">
                <CheckCircleIcon size={18} />
                <span>Query received. We will contact you {SITE.callbackPromise}.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <FieldLabel htmlFor="neet-name" required>Full name</FieldLabel>
                    <Input id="neet-name" type="text" name="name" placeholder="Your name" required value={formData.name} onChange={handleChange} />
                  </div>
                  <div>
                    <FieldLabel htmlFor="neet-phone" required>Mobile number</FieldLabel>
                    <Input id="neet-phone" type="tel" name="phone" placeholder="10-digit number" required value={formData.phone} onChange={handleChange} className="font-mono-num" />
                  </div>
                  <div>
                    <FieldLabel htmlFor="neet-email">Email (optional)</FieldLabel>
                    <Input id="neet-email" type="email" name="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} />
                  </div>
                </div>
                <div>
                  <FieldLabel htmlFor="neet-query">Your question</FieldLabel>
                  <Textarea id="neet-query" name="query" placeholder="Ask about state quota, fees, or AIIMS/MBBS eligibility..." rows={3} value={formData.query} onChange={handleChange} />
                </div>
                <Button type="submit" disabled={loading} variant="primary" size="lg">
                  {loading ? "Submitting..." : "Submit query"}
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
