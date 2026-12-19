import Link from "next/link";
import { Container, Card, Button } from "../components/ui";
import { ExternalLinkIcon } from "../components/ui/Icons";

export const metadata = {
  title: "JEE Main 2026 Guide",
};

export default function JEEMainPage() {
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
              <li className="font-semibold text-[#0f172a]">JEE Main 2026</li>
            </ol>
          </nav>
          <span className="eyebrow mt-4">Engineering entrance · 2026</span>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            JEE Main 2026.
          </h1>
          <p className="mt-2.5 max-w-[660px] text-[15px] text-[#475569]">
            Exam dates, marking scheme, syllabus summary, eligibility, and
            participating NITs, IIITs, and GFTIs.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0]">
            {[
              { label: "Session 1", val: "January 2026", sub: "First week of January" },
              { label: "Session 2", val: "April 2026", sub: "First week of April" },
              { label: "Exam Mode", val: "CBT Online", sub: "Computer-based test" },
              { label: "Total Marks", val: "300", sub: "75 questions · 3 hours" },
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
                <tr><th className="w-48 bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Registration</th><td className="p-4 text-[#475569]">Session 1: Nov–Dec 2025 · Session 2: Feb–Mar 2026</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Exam Pattern</th><td className="p-4 text-[#475569]">Physics, Chemistry, Mathematics (25 questions each) · <span className="font-mono-num">+4 / -1</span> · 3 hours</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Eligibility</th><td className="p-4 text-[#475569]">10+2 with PCM; 75% (65% SC/ST) or top 20 percentile for NITs/IIITs; passed 2024–2026</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Participating</th><td className="p-4 text-[#475569]">31 NITs, 26 IIITs, 33 GFTIs, plus qualifier for 23 IITs via JEE Advanced</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Notable NITs</th><td className="p-4 text-[#475569]">NIT Trichy, NIT Surathkal, NIT Warangal, NIT Calicut, NIT Rourkela, NIT Durgapur, NIT Patna</td></tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#e2e8f0]">
            {[
              ["Physics", "Mechanics, Thermodynamics, Electrodynamics, Optics, Modern Physics"],
              ["Chemistry", "Physical, Organic, and Inorganic Chemistry (NCERT)"],
              ["Mathematics", "Algebra, Calculus, Coordinate Geometry, Trigonometry, Vectors"],
            ].map(([subject, topics]) => (
              <div key={subject} className="border-r border-b border-[#e2e8f0] bg-[#f8fafc] p-5">
                <h2 className="font-display text-[17px] font-bold text-[#0f172a]">{subject}</h2>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">{topics}</p>
              </div>
            ))}
          </div>

          <Card tone="surface" className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">Official portal</p>
              <a href="https://jeemain.nta.nic.in" target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-[15.5px] font-semibold text-[#1d4ed8] hover:underline">
                jeemain.nta.nic.in <ExternalLinkIcon size={14} />
              </a>
            </div>
            <Button href="/counselling" variant="primary">Get admission guidance</Button>
          </Card>
        </Container>
      </section>
    </div>
  );
}
