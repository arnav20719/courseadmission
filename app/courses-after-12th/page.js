"use client";

import Link from "next/link";
import { Container, Card } from "../components/ui";
import { ChevronLeftIcon } from "../components/ui/Icons";

const SECTIONS = [
  {
    num: "01",
    title: "Engineering & Technology (B.Tech / B.E) — 4 Years",
    tone: "ice",
    items: [
      { name: "Computer Science Engineering (CSE)", desc: "Software, AI, ML, Data Science, Cybersecurity" },
      { name: "Electronics & Communication (ECE)", desc: "Chip design, VLSI, Embedded Systems, IoT" },
      { name: "Mechanical Engineering", desc: "Automobile, Robotics, Manufacturing, HVAC" },
      { name: "Civil Engineering", desc: "Construction, Structural, Transportation" },
      { name: "Electrical Engineering (EE)", desc: "Power Systems, Renewable Energy, Electric Vehicles" },
      { name: "Information Technology (IT)", desc: "Networking, Cloud Computing, Database Management" },
    ],
  },
  {
    num: "02",
    title: "Medical & Healthcare Courses",
    tone: "light",
    items: [
      { name: "MBBS (Bachelor of Medicine)", desc: "Duration: 5.5 Years | Entrance: NEET" },
      { name: "BDS (Bachelor of Dental Surgery)", desc: "Duration: 5 Years | Entrance: NEET" },
      { name: "BAMS (Ayurveda)", desc: "Duration: 5.5 Years | Entrance: NEET" },
      { name: "B.Sc Nursing", desc: "Duration: 4 Years | Entrance: NEET/State Exam" },
      { name: "B.Pharm (Pharmacy)", desc: "Duration: 4 Years | Entrance: GPAT/State" },
      { name: "BPT (Physiotherapy)", desc: "Duration: 4.5 Years | Entrance: NEET" },
    ],
  },
  {
    num: "03",
    title: "Commerce & Business Courses",
    tone: "subtle",
    items: [
      { name: "B.Com (Bachelor of Commerce)", desc: "Duration: 3 Years | Accounting, Finance, Taxation" },
      { name: "BBA (Bachelor of Business Admin)", desc: "Duration: 3 Years | Marketing, HR, Finance" },
      { name: "CA (Chartered Accountancy)", desc: "Duration: 4–5 Years | Foundation, Intermediate, Final" },
      { name: "CS (Company Secretary)", desc: "Duration: 2–3 Years | CSEET, Executive, Professional" },
      { name: "CMA (Cost & Management Accountant)", desc: "Duration: 3–4 Years | Institute: ICMAI" },
    ],
  },
  {
    num: "04",
    title: "Arts & Humanities Courses",
    tone: "light",
    items: [
      { name: "BA (Bachelor of Arts)", desc: "Duration: 3 Years | English, History, Political Science, Psychology, Economics" },
      { name: "LL.B (Bachelor of Laws)", desc: "Duration: 3 or 5 Years | Entrance: CLAT, AILET, LSAT" },
      { name: "BJMC (Mass Communication)", desc: "Duration: 3 Years | Journalism, Advertising, PR" },
      { name: "BFA (Fine Arts)", desc: "Duration: 3–4 Years | Painting, Sculpture" },
      { name: "BSW (Social Work)", desc: "Duration: 3 Years | NGO, Counselor" },
    ],
  },
  {
    num: "05",
    title: "Professional & Design Courses",
    tone: "ice",
    items: [
      { name: "BCA (Computer Applications)", desc: "Duration: 3 Years | Software Developer, Web Developer" },
      { name: "B.Arch (Architecture)", desc: "Duration: 5 Years | Entrance: NATA, JEE Main Paper 2" },
      { name: "B.Des (Design)", desc: "Duration: 4 Years | Fashion, Product, Interior" },
      { name: "Hotel Management (BHM)", desc: "Duration: 3–4 Years | Entrance: NCHMCT JEE" },
      { name: "B.Sc Agriculture", desc: "Duration: 4 Years | Agricultural Officer, Researcher" },
    ],
  },
];

export default function CoursesAfter12thPage() {
  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.12] text-[#011845]">
            Courses After 12th
          </h1>
          <p className="mt-2.5 max-w-[640px] text-[15px] text-[#52525c]">
            Complete stream-wise directory of undergraduate degrees and
            professional pathways after Class 12.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-8">
          {SECTIONS.map((sec) => (
            <Card key={sec.num} tone={sec.tone}>
              <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#004ce5]">
                {sec.num}
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] sm:text-[24px] font-semibold text-[#011845]">
                {sec.title}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sec.items.map((item) => (
                  <div key={item.name} className="border border-[#e4e4e4] bg-white p-4">
                    <h3 className="text-[15px] font-semibold text-[#011845]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#52525c]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </Container>
      </section>
    </div>
  );
}
