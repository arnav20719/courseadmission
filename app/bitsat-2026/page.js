import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ExternalLinkIcon } from "../components/ui/Icons";

export const metadata = {
  title: "BITSAT 2026 Guide",
};

export default function BITSATPage() {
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
              <li className="font-semibold text-[#0f172a]">BITSAT 2026</li>
            </ol>
          </nav>
          <span className="eyebrow mt-4">Engineering entrance · 2026</span>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            BITSAT 2026.
          </h1>
          <p className="mt-2.5 max-w-[660px] text-[15px] text-[#475569]">
            BITS Admission Test structure, eligibility, and campus score reference
            for Pilani, Goa, and Hyderabad.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0]">
            {[
              { label: "Session 1", val: "May 2026", sub: "Third week of May" },
              { label: "Session 2", val: "June 2026", sub: "Third week of June" },
              { label: "Registration", val: "Jan – Mar 2026", sub: "Online mode" },
              { label: "Pattern", val: "450 Marks", sub: "130 Qs · 3h (+3 / -1)" },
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
                <tr><th className="w-52 bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Eligibility</th><td className="p-4 text-[#475569]">10+2 PCM · 75% aggregate in PCM and 60% minimum per subject; passed 2025 or 2026</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Syllabus</th><td className="p-4 text-[#475569]">Physics, Chemistry, Mathematics (NCERT) + English Proficiency &amp; Logical Reasoning</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Pilani Campus Band*</th><td className="p-4 font-mono-num font-semibold text-[#0f172a]">350 – 380 / 450</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Goa Campus Band*</th><td className="p-4 font-mono-num font-semibold text-[#0f172a]">320 – 350 / 450</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Hyderabad Campus Band*</th><td className="p-4 font-mono-num font-semibold text-[#0f172a]">310 – 340 / 450</td></tr>
              </tbody>
            </table>
          </div>

          <Card tone="surface" className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">Official website</p>
              <a href="https://bitsadmission.com" target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-[15.5px] font-semibold text-[#1d4ed8] hover:underline">
                bitsadmission.com <ExternalLinkIcon size={14} />
              </a>
            </div>
            <Button href="/counselling" variant="primary">Get free guidance</Button>
          </Card>
        </Container>
      </section>
    </div>
  );
}
