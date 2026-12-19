import Link from "next/link";
import { Container } from "../components/ui";

export const metadata = {
  title: "Courses After 12th",
};

const SECTIONS = [
  {
    num: "01",
    title: "Engineering & Technology (B.Tech / B.E — 4 years)",
    items: [
      { name: "Computer Science Engineering (CSE)", desc: "Software, AI, ML, Data Science, Cybersecurity" },
      { name: "Electronics & Communication (ECE)", desc: "Chip design, VLSI, Embedded Systems, IoT" },
      { name: "Mechanical Engineering", desc: "Automotive, Robotics, Manufacturing, HVAC" },
      { name: "Civil Engineering", desc: "Construction, Structural, Transportation" },
      { name: "Electrical Engineering (EE)", desc: "Power Systems, Renewable Energy, EVs" },
      { name: "Information Technology (IT)", desc: "Networking, Cloud, Database Systems" },
    ],
  },
  {
    num: "02",
    title: "Medical & Healthcare",
    items: [
      { name: "MBBS", desc: "5.5 years · Entrance: NEET UG" },
      { name: "BDS", desc: "5 years · Entrance: NEET UG" },
      { name: "BAMS", desc: "5.5 years · Entrance: NEET UG" },
      { name: "B.Sc Nursing", desc: "4 years · Entrance: NEET / State" },
      { name: "B.Pharm", desc: "4 years · Entrance: GPAT / State" },
      { name: "BPT (Physiotherapy)", desc: "4.5 years · Entrance: NEET / State" },
    ],
  },
  {
    num: "03",
    title: "Commerce & Business",
    items: [
      { name: "B.Com", desc: "3 years · Accounting, Finance, Taxation" },
      { name: "BBA", desc: "3 years · Marketing, HR, Finance" },
      { name: "CA (Chartered Accountancy)", desc: "4–5 years · Foundation, Inter, Final" },
      { name: "CS (Company Secretary)", desc: "2–3 years · CSEET, Executive, Professional" },
      { name: "CMA", desc: "3–4 years · Institute: ICMAI" },
    ],
  },
  {
    num: "04",
    title: "Arts & Humanities",
    items: [
      { name: "BA", desc: "3 years · English, History, Political Science, Psychology, Economics" },
      { name: "LL.B", desc: "3 or 5 years · Entrance: CLAT, AILET, LSAT" },
      { name: "BJMC", desc: "3 years · Journalism, Advertising, PR" },
      { name: "BFA", desc: "3–4 years · Fine & Applied Arts" },
      { name: "BSW", desc: "3 years · Social Work & Policy" },
    ],
  },
  {
    num: "05",
    title: "Professional & Design",
    items: [
      { name: "BCA", desc: "3 years · Computer Applications & Software" },
      { name: "B.Arch", desc: "5 years · Entrance: NATA, JEE Main Paper 2" },
      { name: "B.Des", desc: "4 years · Fashion, Product, Interior" },
      { name: "Hotel Management (BHM)", desc: "3–4 years · Entrance: NCHMCT JEE" },
      { name: "B.Sc Agriculture", desc: "4 years · Agronomy, Research, Agribusiness" },
    ],
  },
];

export default function CoursesAfter12thPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-10 sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#1d4ed8]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#0f172a]">Courses After 12th</li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            Courses after 12th.
          </h1>
          <p className="mt-2.5 max-w-[640px] text-[15px] text-[#475569]">
            Stream-wise index of undergraduate degrees, durations, and common
            entrance requirements after Class 12.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-12">
          {SECTIONS.map((sec) => (
            <section key={sec.num} className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8]">
                  {sec.num}
                </span>
                <h2 className="font-display text-[22px] font-bold text-[#0f172a]">
                  {sec.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#e2e8f0]">
                {sec.items.map((item) => (
                  <div
                    key={item.name}
                    className="border-r border-b border-[#e2e8f0] bg-white p-5"
                  >
                    <h3 className="text-[15.5px] font-bold text-[#0f172a]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </Container>
      </section>
    </div>
  );
}
