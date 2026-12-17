"use client";

import { useState } from "react";
import { Container, Badge, Button, Input } from "../components/ui";
import {
  SearchIcon,
  ClockIcon,
  ArrowRightIcon,
  BarChartIcon,
  CodeIcon,
  BriefcaseIcon,
  FlaskIcon,
  ScaleIcon,
  LeafIcon,
  StethoscopeIcon,
  BuildingIcon,
  AwardIcon,
  SparkIcon,
} from "../components/ui/Icons";

const COURSES = [
  { name: "B.Com", Icon: BarChartIcon, duration: "3 Years", eligibility: "10+2 Commerce", careers: "CA, CS, CMA, MBA, Banking" },
  { name: "BCA", Icon: CodeIcon, duration: "3 Years", eligibility: "10+2 with Mathematics", careers: "Software Developer, Web Developer, System Analyst" },
  { name: "BBA", Icon: BriefcaseIcon, duration: "3 Years", eligibility: "10+2 any stream", careers: "Marketing, Finance, HR, Entrepreneurship" },
  { name: "B.Pharm", Icon: FlaskIcon, duration: "4 Years", eligibility: "10+2 PCB/PCM", careers: "Pharmacist, Drug Inspector, Clinical Research" },
  { name: "LLB", Icon: ScaleIcon, duration: "3 Years", eligibility: "Bachelor's degree", careers: "Lawyer, Legal Advisor, Judge, Corporate Counsel" },
  { name: "B.Sc Agriculture", Icon: LeafIcon, duration: "4 Years", eligibility: "10+2 PCB/PCM", careers: "Agricultural Officer, Farm Manager, Research Scientist" },
  { name: "B.Sc Nursing", Icon: StethoscopeIcon, duration: "4 Years", eligibility: "10+2 PCB", careers: "Staff Nurse, Nursing Supervisor, Educator" },
  { name: "B.Arch", Icon: BuildingIcon, duration: "5 Years", eligibility: "10+2 with Mathematics", careers: "Architect, Urban Planner, Interior Designer" },
  { name: "Hotel Management", Icon: AwardIcon, duration: "3-4 Years", eligibility: "10+2 any stream", careers: "Hotel Manager, Chef, Event Planner, Airlines" },
  { name: "B.Des", Icon: SparkIcon, duration: "4 Years", eligibility: "10+2 any stream", careers: "Fashion Designer, UI/UX Designer, Product Designer" },
];

export default function OtherCoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredCourses = COURSES.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.careers.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
            Beyond Engineering &amp; Medical
          </p>
          <h1 className="mt-3 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.1] text-[#162120]">
            Other popular courses.
          </h1>
          <p className="mt-2.5 max-w-[620px] text-[15px] text-[#4b5856]">
            Explore diverse undergraduate degree options across commerce, law,
            healthcare, management, computer applications, and design.
          </p>

          <div className="relative mt-7 max-w-[520px]">
            <SearchIcon
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#616161]"
            />
            <Input
              type="text"
              aria-label="Search courses"
              placeholder="Search courses or career paths..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          {filteredCourses.length === 0 ? (
            <div className="rounded-xl border border-[#e3ddd1] bg-white p-12 text-center text-[#4b5856]">
              No courses found matching &ldquo;{searchTerm}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => {
                const Icon = course.Icon;
                return (
                  <article
                    key={course.name}
                    className="flex flex-col justify-between rounded-xl border border-[#e3ddd1] bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#0f5c56]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e4f2ef] text-[#0f5c56]">
                          <Icon size={20} />
                        </span>
                        <Badge tone="neutral">
                          <ClockIcon size={12} />
                          {course.duration}
                        </Badge>
                      </div>

                      <h2 className="mt-4 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                        {course.name}
                      </h2>

                      <dl className="mt-4 space-y-2.5 border-t border-[#e3ddd1] pt-4 text-[13px]">
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                            Eligibility
                          </dt>
                          <dd className="mt-0.5 text-[#162120]">{course.eligibility}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                            Career Options
                          </dt>
                          <dd className="mt-0.5 text-[#4b5856]">{course.careers}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6">
                      <Button
                        href={`/colleges?stream=${encodeURIComponent(course.name)}`}
                        variant="primary"
                        fullWidth
                      >
                        Find Colleges
                        <ArrowRightIcon size={14} />
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
