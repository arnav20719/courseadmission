"use client";

import Link from "next/link";
import { Container, Card } from "../components/ui";
import { ChevronLeftIcon } from "../components/ui/Icons";

const TRACKS = [
  {
    num: "01",
    title: "Science Stream (PCM — Physics, Chemistry, Maths)",
    tone: "ice",
    items: [
      {
        name: "Engineering (B.Tech / B.E)",
        duration: "4 Years",
        exams: "JEE Main, JEE Advanced, BITSAT, VITEEE, SRMJEE, COMEDK",
        colleges: "IITs, NITs, BITS Pilani, VIT, SRM, DTU, NSIT",
        salary: "₹4–8 LPA (₹15–25 LPA for IITs)",
        roles: "Software, Civil, Mechanical, Data Science, AI/ML Engineer",
      },
      {
        name: "Architecture (B.Arch)",
        duration: "5 Years",
        exams: "NATA, JEE Main Paper 2",
        colleges: "SPA Delhi, IIT Kharagpur, CEPT Ahmedabad, JJ School",
        salary: "₹3–6 LPA",
        roles: "Architect, Urban Planner, Interior & Landscape Designer",
      },
      {
        name: "Merchant Navy (B.Sc Nautical Science)",
        duration: "3 Years + Training",
        exams: "IMU CET, JEE Main",
        colleges: "Indian Maritime University, TS Chanakya, AMET University",
        salary: "₹8–15 LPA (Tax-free)",
        roles: "Deck Officer, Marine Engineer, Captain, Port Manager",
      },
    ],
  },
  {
    num: "02",
    title: "Science Stream (PCB — Physics, Chemistry, Biology)",
    tone: "light",
    items: [
      {
        name: "MBBS (Doctor)",
        duration: "5.5 Years (incl. internship)",
        exams: "NEET",
        colleges: "AIIMS, CMC Vellore, JIPMER, Maulana Azad Medical College",
        salary: "₹6–12 LPA (₹15–30 LPA specialists)",
        roles: "Physician, Surgeon, Pediatrician, Medical Officer",
      },
      {
        name: "BDS (Dentist)",
        duration: "5 Years (incl. internship)",
        exams: "NEET",
        colleges: "Maulana Azad Institute of Dental Sciences, Manipal",
        salary: "₹4–8 LPA",
        roles: "Dentist, Orthodontist, Dental Surgeon, Oral Pathologist",
      },
      {
        name: "B.Pharm (Pharmacy)",
        duration: "4 Years",
        exams: "GPAT, BITSAT, NIPER JEE",
        colleges: "NIPER, BITS Pilani, Jamia Hamdard, Manipal",
        salary: "₹3–6 LPA",
        roles: "Pharmacist, Clinical Research Associate, Drug Inspector",
      },
    ],
  },
  {
    num: "03",
    title: "Commerce Stream",
    tone: "subtle",
    items: [
      {
        name: "Chartered Accountancy (CA)",
        duration: "4–5 Years",
        exams: "CA Foundation, Intermediate, Final",
        colleges: "ICAI & Regional Coaching Centers",
        salary: "₹7–12 LPA (₹20–30 LPA experienced)",
        roles: "Auditor, Tax Consultant, Finance Manager, CFO",
      },
      {
        name: "Bachelor of Commerce (B.Com)",
        duration: "3 Years",
        exams: "CUET UG / Merit",
        colleges: "SRCC, Hindu College, Loyola College, Christ University",
        salary: "₹3–5 LPA (₹6–10 LPA after MBA)",
        roles: "Accountant, Financial Analyst, Banking Officer, Auditor",
      },
      {
        name: "Company Secretary (CS)",
        duration: "2–3 Years",
        exams: "CSEET, CS Executive, CS Professional",
        colleges: "ICSI",
        salary: "₹5–10 LPA",
        roles: "Company Secretary, Legal Advisor, Compliance Officer",
      },
    ],
  },
  {
    num: "04",
    title: "Arts / Humanities Stream",
    tone: "light",
    items: [
      {
        name: "Bachelor of Arts (BA)",
        duration: "3 Years",
        exams: "CUET UG / University Entrance",
        colleges: "DU colleges, JNU, BHU, Presidency University, Loyola",
        salary: "₹2–5 LPA (₹5–10 LPA after MA)",
        roles: "Civil Services, Journalist, Teacher, Psychologist, Economist",
      },
      {
        name: "Bachelor of Laws (LL.B)",
        duration: "3 or 5 Years (integrated)",
        exams: "CLAT, AILET, LSAT India, DU LLB",
        colleges: "NLU Delhi, NALSAR Hyderabad, NLSIU Bangalore, GLC Mumbai",
        salary: "₹5–10 LPA (₹15–30 LPA corporate law)",
        roles: "Lawyer, Legal Advisor, Judge, Corporate Counsel",
      },
      {
        name: "Mass Communication & Journalism",
        duration: "3 Years",
        exams: "IPU CET, SET, JMI Entrance, IIMC",
        colleges: "IIMC, XIC Mumbai, AJK MCRC, Symbiosis Pune",
        salary: "₹3–6 LPA",
        roles: "Journalist, PR Specialist, Digital Marketing, Content",
      },
    ],
  },
];

export default function CareersPage() {
  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.12] text-[#011845]">
            Careers After 12th
          </h1>
          <p className="mt-2.5 max-w-[640px] text-[15px] text-[#52525c]">
            Compare duration, entrance exams, top institutes, salary bands, and
            typical job roles across PCM, PCB, Commerce, and Humanities.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-8">
          {TRACKS.map((track) => (
            <Card key={track.num} tone={track.tone}>
              <p className="font-[var(--font-mono)] text-[12px] font-semibold text-[#004ce5]">
                {track.num}
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] sm:text-[24px] font-semibold text-[#011845]">
                {track.title}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {track.items.map((item) => (
                  <div key={item.name} className="border border-[#e4e4e4] bg-white p-5 space-y-2 text-[13px]">
                    <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#011845]">
                      {item.name}
                    </h3>
                    <p><strong className="text-[#011845]">Duration:</strong> <span className="text-[#52525c]">{item.duration}</span></p>
                    <p><strong className="text-[#011845]">Entrance Exams:</strong> <span className="text-[#52525c]">{item.exams}</span></p>
                    <p><strong className="text-[#011845]">Top Colleges:</strong> <span className="text-[#52525c]">{item.colleges}</span></p>
                    <p><strong className="text-[#004ce5]">Average Salary:</strong> <span className="font-semibold text-[#011845]">{item.salary}</span></p>
                    <p><strong className="text-[#011845]">Job Roles:</strong> <span className="text-[#52525c]">{item.roles}</span></p>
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
