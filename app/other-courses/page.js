"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Input } from "../components/ui";
import { SearchIcon, ArrowRightIcon } from "../components/ui/Icons";

const COURSES = [
  { code: "COM", name: "B.Com", duration: "3 years", eligibility: "10+2 Commerce", careers: "CA, CS, CMA, MBA, Banking", stream: "Commerce" },
  { code: "BCA", name: "BCA", duration: "3 years", eligibility: "10+2 with Mathematics", careers: "Software Developer, Web Developer, System Analyst", stream: "Computer Applications" },
  { code: "BBA", name: "BBA", duration: "3 years", eligibility: "10+2 any stream", careers: "Marketing, Finance, HR, Operations", stream: "Management" },
  { code: "PHM", name: "B.Pharm", duration: "4 years", eligibility: "10+2 PCB/PCM", careers: "Pharmacist, Drug Inspector, Clinical Research", stream: "Pharmacy" },
  { code: "LAW", name: "LL.B", duration: "3 years", eligibility: "Bachelor's degree", careers: "Lawyer, Legal Advisor, Corporate Counsel", stream: "Law" },
  { code: "AGR", name: "B.Sc Agriculture", duration: "4 years", eligibility: "10+2 PCB/PCM", careers: "Agricultural Officer, Farm Manager, Research", stream: "Agriculture" },
  { code: "NUR", name: "B.Sc Nursing", duration: "4 years", eligibility: "10+2 PCB", careers: "Staff Nurse, Nursing Supervisor, Educator", stream: "Medical" },
  { code: "ARC", name: "B.Arch", duration: "5 years", eligibility: "10+2 with Mathematics", careers: "Architect, Urban Planner, Interior Designer", stream: "Engineering" },
  { code: "BHM", name: "Hotel Management", duration: "3–4 years", eligibility: "10+2 any stream", careers: "Hotel Manager, Chef, Event Operations", stream: "Management" },
  { code: "DES", name: "B.Des", duration: "4 years", eligibility: "10+2 any stream", careers: "Industrial, Fashion, or Product Designer", stream: "General" },
];

export default function OtherCoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredCourses = COURSES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.careers.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.eligibility.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
              <li className="font-semibold text-[#0f172a]">Other Courses</li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            Other degree tracks.
          </h1>
          <p className="mt-2.5 max-w-[620px] text-[15px] text-[#475569]">
            Compare undergraduate programs outside core B.Tech and MBBS—duration,
            eligibility, and typical career routes.
          </p>

          <div className="relative mt-6 max-w-lg">
            <SearchIcon
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]"
            />
            <Input
              type="search"
              aria-label="Search courses"
              placeholder="Search course, eligibility, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container>
          {filteredCourses.length === 0 ? (
            <div className="border border-[#e2e8f0] bg-[#f8fafc] p-12 text-center text-[#475569]">
              No courses matched &ldquo;{searchTerm}&rdquo;.
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="bg-[#0f172a] text-white font-mono-num text-[11px] uppercase tracking-[0.08em]">
                    <th className="p-3.5 w-20">Code</th>
                    <th className="p-3.5 w-48">Course</th>
                    <th className="p-3.5 w-28">Duration</th>
                    <th className="p-3.5 w-52">Eligibility</th>
                    <th className="p-3.5">Typical paths</th>
                    <th className="p-3.5 w-36 text-right">Directory</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {filteredCourses.map((course) => (
                    <tr key={course.name} className="hover:bg-[#f8fafc]">
                      <td className="p-3.5 font-mono-num text-[12px] font-semibold text-[#1d4ed8]">
                        {course.code}
                      </td>
                      <td className="p-3.5 font-display text-[15.5px] font-bold text-[#0f172a]">
                        {course.name}
                      </td>
                      <td className="p-3.5 font-mono-num text-[13px] text-[#475569]">
                        {course.duration}
                      </td>
                      <td className="p-3.5 text-[#0f172a]">{course.eligibility}</td>
                      <td className="p-3.5 text-[#475569]">{course.careers}</td>
                      <td className="p-3.5 text-right">
                        <Link
                          href={`/colleges?stream=${encodeURIComponent(course.stream)}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#1d4ed8] hover:underline whitespace-nowrap"
                        >
                          Find colleges <ArrowRightIcon size={12} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
