import Link from "next/link";
import { Container } from "../components/ui";

export const metadata = {
  title: "Careers After 12th",
};

const TRACKS = [
  {
    num: "01",
    title: "Science Stream (PCM — Physics, Chemistry, Maths)",
    items: [
      {
        name: "Engineering (B.Tech / B.E)",
        duration: "4 years",
        exams: "JEE Main, JEE Advanced, BITSAT, VITEEE, SRMJEEE, COMEDK",
        colleges: "IITs, NITs, BITS Pilani, VIT, SRM, DTU, NSUT",
        salary: "₹4–8 LPA (₹15–25 LPA IITs)",
        roles: "Software, Civil, Mechanical, Data Science, AI/ML",
      },
      {
        name: "Architecture (B.Arch)",
        duration: "5 years",
        exams: "NATA, JEE Main Paper 2",
        colleges: "SPA Delhi, IIT Kharagpur, CEPT Ahmedabad, JJ School",
        salary: "₹3–6 LPA",
        roles: "Architect, Urban Planner, Interior & Landscape Design",
      },
      {
        name: "Merchant Navy (B.Sc Nautical Science)",
        duration: "3 yrs + training",
        exams: "IMU CET, JEE Main",
        colleges: "Indian Maritime University, TS Chanakya, AMET",
        salary: "₹8–15 LPA",
        roles: "Deck Officer, Marine Engineer, Port Manager",
      },
    ],
  },
  {
    num: "02",
    title: "Science Stream (PCB — Physics, Chemistry, Biology)",
    items: [
      {
        name: "MBBS",
        duration: "5.5 yrs (incl. intern)",
        exams: "NEET UG",
        colleges: "AIIMS, CMC Vellore, JIPMER, MAMC Delhi",
        salary: "₹6–12 LPA",
        roles: "Physician, Surgeon, Medical Officer",
      },
      {
        name: "BDS",
        duration: "5 yrs (incl. intern)",
        exams: "NEET UG",
        colleges: "MAIDS Delhi, Manipal College of Dental Sciences",
        salary: "₹4–8 LPA",
        roles: "Dentist, Orthodontist, Dental Surgeon",
      },
      {
        name: "B.Pharm",
        duration: "4 years",
        exams: "GPAT, BITSAT, State Pharmacy CETs",
        colleges: "NIPER, BITS Pilani, Jamia Hamdard, Manipal",
        salary: "₹3–6 LPA",
        roles: "Pharmacist, Clinical Research, Drug Inspector",
      },
    ],
  },
  {
    num: "03",
    title: "Commerce Stream",
    items: [
      {
        name: "Chartered Accountancy (CA)",
        duration: "4–5 years",
        exams: "CA Foundation, Intermediate, Final",
        colleges: "ICAI registration",
        salary: "₹7–12 LPA",
        roles: "Auditor, Tax Consultant, Finance Controller",
      },
      {
        name: "B.Com",
        duration: "3 years",
        exams: "CUET UG / Merit",
        colleges: "SRCC, Hindu College, Loyola, Christ University",
        salary: "₹3–5 LPA",
        roles: "Accountant, Financial Analyst, Banking",
      },
      {
        name: "Company Secretary (CS)",
        duration: "2–3 years",
        exams: "CSEET, Executive, Professional",
        colleges: "ICSI",
        salary: "₹5–10 LPA",
        roles: "Company Secretary, Legal & Compliance Officer",
      },
    ],
  },
  {
    num: "04",
    title: "Arts / Humanities Stream",
    items: [
      {
        name: "Bachelor of Arts (BA)",
        duration: "3 years",
        exams: "CUET UG / University Entrance",
        colleges: "DU, JNU, BHU, Presidency, Loyola",
        salary: "₹2–5 LPA",
        roles: "Civil Services, Journalism, Education, Policy",
      },
      {
        name: "Bachelor of Laws (LL.B)",
        duration: "3 or 5 yrs integrated",
        exams: "CLAT, AILET, DU LLB",
        colleges: "NLU Delhi, NALSAR, NLSIU, GLC Mumbai",
        salary: "₹5–10 LPA",
        roles: "Advocate, Legal Advisor, Corporate Counsel",
      },
      {
        name: "Mass Communication & Journalism",
        duration: "3 years",
        exams: "IPU CET, SET, JMI Entrance, IIMC",
        colleges: "IIMC, XIC Mumbai, AJK MCRC, Symbiosis Pune",
        salary: "₹3–6 LPA",
        roles: "Reporter, PR, Editor, Content Producer",
      },
    ],
  },
];

export default function CareersPage() {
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
              <li className="font-semibold text-[#0f172a]">Careers After 12th</li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            Careers after 12th.
          </h1>
          <p className="mt-2.5 max-w-[640px] text-[15px] text-[#475569]">
            Structured comparison of durations, entrance exams, example
            institutions, and indicative early-career bands by Class 12 stream.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="space-y-12">
          {TRACKS.map((track) => (
            <section key={track.num} className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8]">
                  {track.num}
                </span>
                <h2 className="font-display text-[22px] font-bold text-[#0f172a]">
                  {track.title}
                </h2>
              </div>

              <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
                <table className="w-full min-w-[760px] border-collapse text-left text-[13.5px]">
                  <thead className="bg-[#0f172a] text-white font-mono-num text-[11px] uppercase tracking-[0.08em]">
                    <tr>
                      <th className="p-3.5 w-48">Track</th>
                      <th className="p-3.5 w-32">Duration</th>
                      <th className="p-3.5 w-52">Exams</th>
                      <th className="p-3.5 w-52">Example Institutes</th>
                      <th className="p-3.5 w-36">Typical Band*</th>
                      <th className="p-3.5">Roles</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    {track.items.map((item) => (
                      <tr key={item.name} className="hover:bg-[#f8fafc] align-top">
                        <td className="p-3.5 font-semibold text-[#0f172a]">
                          {item.name}
                        </td>
                        <td className="p-3.5 font-mono-num text-[12.5px] text-[#475569]">
                          {item.duration}
                        </td>
                        <td className="p-3.5 text-[#475569]">{item.exams}</td>
                        <td className="p-3.5 text-[#475569]">{item.colleges}</td>
                        <td className="p-3.5 font-mono-num text-[12.5px] font-semibold text-[#0f172a]">
                          {item.salary}
                        </td>
                        <td className="p-3.5 text-[#475569]">{item.roles}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          <p className="font-mono-num text-[12px] text-[#475569]">
            *Indicative early-career bands vary widely by college, city, and role.
          </p>
        </Container>
      </section>
    </div>
  );
}
