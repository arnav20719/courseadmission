import Link from "next/link";
import { Container, Card, Button } from "../components/ui";

export const metadata = {
  title: "CAT 2026 Guide",
};

export default function CATPage() {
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
              <li className="font-semibold text-[#0f172a]">CAT 2026</li>
            </ol>
          </nav>
          <span className="eyebrow mt-4">Management entrance · 2026</span>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            CAT 2026.
          </h1>
          <p className="mt-2.5 max-w-[660px] text-[15px] text-[#475569]">
            Common Admission Test schedule, section structure, eligibility, and
            IIM participating campus reference.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0]">
            {[
              { label: "Exam Date", val: "Nov 2026", sub: "Last week of November" },
              { label: "Registration", val: "Aug – Sep 2026", sub: "Online portal" },
              { label: "Total Marks", val: "198", sub: "66 questions (+3 / -1)" },
              { label: "Duration", val: "2 Hours", sub: "40 min per section" },
            ].map((item) => (
              <div key={item.label} className="border-r border-b border-[#e2e8f0] bg-white p-5">
                <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1d4ed8]">{item.label}</p>
                <p className="mt-2 font-mono-num text-[21px] font-semibold text-[#0f172a]">{item.val}</p>
                <p className="mt-1 text-[13px] text-[#475569]">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#e2e8f0]">
            {[
              ["VARC", "Reading Comprehension, Para Jumbles, Summary, Vocabulary"],
              ["DILR", "Data Tables, Charts, Puzzles, Seating Arrangements"],
              ["QA", "Arithmetic, Algebra, Geometry, Number System"],
            ].map(([subject, topics]) => (
              <div key={subject} className="border-r border-b border-[#e2e8f0] bg-[#f8fafc] p-5">
                <h2 className="font-display text-[17px] font-bold text-[#0f172a]">{subject}</h2>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">{topics}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto border border-[#e2e8f0]">
            <table className="w-full border-collapse text-left text-[14px]">
              <tbody className="divide-y divide-[#e2e8f0]">
                <tr><th className="w-48 bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Eligibility</th><td className="p-4 text-[#475569]">Bachelor&apos;s degree with 50% (45% SC/ST/PwD); final-year students may apply; no age limit</td></tr>
                <tr><th className="bg-[#f8fafc] p-4 font-semibold text-[#0f172a]">Notable IIMs</th><td className="p-4 text-[#475569]">IIM Ahmedabad, Bangalore, Calcutta, Lucknow, Kozhikode, Indore, Mumbai</td></tr>
              </tbody>
            </table>
          </div>

          <Card tone="surface" className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[15px] font-medium text-[#0f172a]">
              Need help shortlisting MBA or PGDM institutions matching your budget?
            </p>
            <Button href="/counselling" variant="primary">Talk to an advisor</Button>
          </Card>
        </Container>
      </section>
    </div>
  );
}
