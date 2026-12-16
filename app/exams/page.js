"use client";

import { useState } from "react";
import { Container, Card } from "../components/ui";
import { ExternalLinkIcon, BookOpenIcon, ClockIcon, CheckCircleIcon, AwardIcon } from "../components/ui/Icons";

const EXAM_CATEGORIES = [
  { id: "engineering", name: "Engineering" },
  { id: "medical", name: "Medical" },
  { id: "management", name: "Management" },
  { id: "computer", name: "Computer Applications" },
  { id: "commerce", name: "Commerce & Banking" },
  { id: "law", name: "Law" },
  { id: "design", name: "Design" },
];

const EXAMS_DATA = {
  engineering: [
    {
      name: "JEE Main 2026",
      dates: ["January Session: Jan 15–31, 2026", "April Session: Apr 1–15, 2026"],
      registration: "Dec 15, 2025 – Jan 10, 2026",
      eligibility: "10+2 with PCM, 75% for NITs/IIITs (65% for SC/ST)",
      syllabus: "Physics, Chemistry, Mathematics (Class 11 & 12 NCERT)",
      pattern: "90 MCQs, 3 hours, +4 for correct, -1 for incorrect",
      website: "https://jeemain.nta.nic.in",
      colleges: "NITs, IIITs, GFTIs, 3000+ Private Colleges",
      preparation: "NCERT books, Previous 10 year papers, Mock tests",
    },
    {
      name: "JEE Advanced 2026",
      dates: ["May 24, 2026"],
      registration: "April 2026",
      eligibility: "Top 2,50,000 JEE Main rankers",
      syllabus: "JEE Main syllabus + additional topics",
      pattern: "2 papers, 3 hours each, MCQs + Numerical",
      website: "https://jeeadv.ac.in",
      colleges: "23 IITs, IISc Bangalore",
      preparation: "Concept clarity, Advanced problem solving, Previous JEE Advanced papers",
    },
    {
      name: "BITSAT 2026",
      dates: ["May 20–30, 2026"],
      registration: "Jan – March 2026",
      eligibility: "10+2 with PCM, 75% aggregate",
      syllabus: "NCERT + Higher order thinking",
      pattern: "130 MCQs, 3 hours, +3 for correct, -1 for incorrect",
      website: "https://bitsadmission.com",
      colleges: "BITS Pilani, BITS Goa, BITS Hyderabad",
      preparation: "Speed and accuracy, Time management",
    },
    {
      name: "VITEEE 2026",
      dates: ["April 15–25, 2026"],
      registration: "Nov 2025 – March 2026",
      eligibility: "10+2 with PCM, 60% aggregate",
      syllabus: "11th & 12th NCERT",
      pattern: "125 MCQs, 2.5 hours, +1 for correct",
      website: "https://viteee.vit.ac.in",
      colleges: "VIT Vellore, VIT Chennai, VIT AP, VIT Bhopal",
      preparation: "NCERT, Time management, Mock tests",
    },
    {
      name: "SRMJEEE 2026",
      dates: ["April – June 2026 (Multiple phases)"],
      registration: "Nov 2025 – May 2026",
      eligibility: "10+2 with PCM, 60% aggregate",
      syllabus: "11th & 12th syllabus",
      pattern: "125 MCQs, 2.5 hours",
      website: "https://applications.srmist.edu.in",
      colleges: "SRM University (Kattankulathur, Ramapuram, Vadapalani)",
      preparation: "NCERT, Online mock tests",
    },
    {
      name: "COMEDK UGET 2026",
      dates: ["May 10, 2026"],
      registration: "Jan – March 2026",
      eligibility: "10+2 with PCM, 45% aggregate",
      syllabus: "2nd PUC syllabus",
      pattern: "180 MCQs, 3 hours",
      website: "https://comedk.org",
      colleges: "150+ Private Engineering Colleges in Karnataka",
      preparation: "NCERT, Previous year papers",
    },
    {
      name: "WBJEE 2026",
      dates: ["April 28, 2026"],
      registration: "Dec 2025 – Jan 2026",
      eligibility: "10+2 with PCM, 45% aggregate",
      syllabus: "West Bengal Board + NCERT",
      pattern: "155 MCQs, 2 Papers, 4 hours",
      website: "https://wbjeeb.nic.in",
      colleges: "Jadavpur University, IIEST Shibpur, 30+ Govt Colleges",
      preparation: "State board syllabus focus",
    },
  ],
  medical: [
    {
      name: "NEET 2026",
      dates: ["May 5, 2026"],
      registration: "February – March 2026",
      eligibility: "10+2 with PCB, 50% for General (40% for SC/ST/OBC)",
      syllabus: "Physics, Chemistry, Biology (Botany & Zoology) - NCERT",
      pattern: "200 MCQs, 180 to answer, 3hr 20min, +4 for correct, -1 for incorrect",
      website: "https://neet.nta.nic.in",
      colleges: "AIIMS, JIPMER, All Govt & Private Medical Colleges",
      preparation: "NCERT focus, Daily revisions, Mock tests",
    },
    {
      name: "AIIMS MBBS",
      dates: ["May 2026 (Same as NEET)"],
      registration: "Through NEET only",
      eligibility: "NEET qualified",
      syllabus: "NEET syllabus",
      pattern: "Same as NEET",
      website: "https://aiimsexams.ac.in",
      colleges: "All AIIMS (Delhi, Bhopal, Bhubaneswar, Jodhpur, Patna, etc.)",
      preparation: "Extra focus on AIIMS-specific topics",
    },
  ],
  management: [
    {
      name: "CAT 2026",
      dates: ["November 24, 2026"],
      registration: "August – September 2026",
      eligibility: "Bachelor's degree with 50% (45% for SC/ST)",
      syllabus: "VARC, DILR, Quantitative Aptitude",
      pattern: "66 MCQs, 2 hours, +3 for correct, -1 for incorrect",
      website: "https://iimcat.ac.in",
      colleges: "20 IIMs, 100+ Top B-schools",
      preparation: "Concept clarity, Speed, Mock tests",
    },
    {
      name: "XAT 2026",
      dates: ["January 4, 2026"],
      registration: "August – November 2025",
      eligibility: "Bachelor's degree (any discipline)",
      syllabus: "VA, DM, QA, GK",
      pattern: "100+ MCQs, 3 hours, +1 for correct, -0.25 for incorrect",
      website: "https://xatonline.in",
      colleges: "XLRI, SPJIMR, XIMB, 150+ B-schools",
      preparation: "Decision Making section specially",
    },
    {
      name: "MAT 2026",
      dates: ["Feb, May, Sep, Dec 2026 (4 times a year)"],
      registration: "Always open",
      eligibility: "Bachelor's degree",
      syllabus: "Language, Intelligence, Data, Math",
      pattern: "200 MCQs, 2.5 hours",
      website: "https://mat.aima.in",
      colleges: "600+ B-schools (not IIMs)",
      preparation: "Focus on speed and accuracy",
    },
  ],
  computer: [
    {
      name: "NIMCET 2026",
      dates: ["May 2026"],
      registration: "March – April 2026",
      eligibility: "BCA/B.Sc/B.Tech with 60%",
      syllabus: "Mathematics, Reasoning, Computer, English",
      pattern: "120 MCQs, 2 hours",
      website: "https://nimcet.in",
      colleges: "NITs for MCA",
      preparation: "Focus on Mathematics and Computer",
    },
    {
      name: "CUET PG (MCA)",
      dates: ["March 2026"],
      registration: "January 2026",
      eligibility: "BCA/B.Sc/B.Tech",
      syllabus: "Computer Science, Mathematics",
      pattern: "75 MCQs, 1.5 hours",
      website: "https://cuet.nta.nic.in",
      colleges: "Central Universities for MCA",
      preparation: "Computer fundamentals + Mathematics",
    },
  ],
  commerce: [
    {
      name: "CUET UG (B.Com)",
      dates: ["May 2026"],
      registration: "February – March 2026",
      eligibility: "10+2 Commerce/Arts/Science",
      syllabus: "Accountancy, Business Studies, Economics, Maths",
      pattern: "MCQs, 45 minutes per subject",
      website: "https://cuet.samarth.ac.in",
      colleges: "DU, BHU, Allahabad University, 250+ Central/State Universities",
      preparation: "NCERT Commerce books",
    },
    {
      name: "CA Foundation",
      dates: ["June & December 2026"],
      registration: "January & July 2026",
      eligibility: "10+2 pass",
      syllabus: "Accounts, Law, Maths, Economics",
      pattern: "4 papers, 200 marks each",
      website: "https://icai.org",
      colleges: "Any (self-study + coaching)",
      preparation: "ICAI study material, Practice manuals",
    },
  ],
  law: [
    {
      name: "CLAT 2026",
      dates: ["December 2026"],
      registration: "July – November 2026",
      eligibility: "10+2 with 45% (40% for SC/ST)",
      syllabus: "Legal Reasoning, Logical Reasoning, English, GK, Math",
      pattern: "120 MCQs, 2 hours, +1 for correct",
      website: "https://consortiumofnlus.ac.in",
      colleges: "22 NLUs + 50+ Private Law Colleges",
      preparation: "Legal aptitude, Reading newspapers",
    },
    {
      name: "AILET 2026",
      dates: ["May 2026"],
      registration: "January – April 2026",
      eligibility: "10+2 with 50%",
      syllabus: "English, GK, Legal Reasoning, Logical Reasoning",
      pattern: "150 MCQs, 1.5 hours",
      website: "https://nludelhi.ac.in",
      colleges: "NLU Delhi",
      preparation: "Focus on English and Legal Aptitude",
    },
  ],
  design: [
    {
      name: "NID DAT 2026",
      dates: ["Prelims: January 2026 · Mains: April 2026"],
      registration: "September – November 2025",
      eligibility: "10+2 pass",
      syllabus: "Design Aptitude, Creativity, Drawing",
      pattern: "MCQs + Subjective drawing",
      website: "https://nid.edu",
      colleges: "NID Ahmedabad, NID Bengaluru, NID Gandhinagar",
      preparation: "Practice drawing, Creative thinking",
    },
    {
      name: "UCEED 2026",
      dates: ["January 2026"],
      registration: "October – November 2025",
      eligibility: "10+2 pass",
      syllabus: "Visualization, Observation, Design, Drawing",
      pattern: "MCQs + Numerical + Drawing",
      website: "https://uceed.iitb.ac.in",
      colleges: "IIT Bombay, IIT Guwahati, IIT Hyderabad, IIITDM Jabalpur",
      preparation: "Spatial ability, Observation skills",
    },
  ],
};

const PREP_TIPS = [
  { Icon: ClockIcon, title: "Make a Schedule", desc: "Create daily, weekly, and monthly study plans." },
  { Icon: BookOpenIcon, title: "NCERT First", desc: "Complete NCERT thoroughly before reference books." },
  { Icon: CheckCircleIcon, title: "Revision is Key", desc: "Revise core topics at least 3–4 times before the exam." },
  { Icon: AwardIcon, title: "Mock Tests", desc: "Attempt 20–30 timed mock tests to sharpen accuracy." },
];

export default function ExamsPage() {
  const [selectedCategory, setSelectedCategory] = useState("engineering");
  const currentExams = EXAMS_DATA[selectedCategory] || [];

  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#004ce5]">
            &lt; Exam Calendar &amp; Guides &gt;
          </p>
          <h1 className="mt-3 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.1] text-[#011845]">
            Entrance Exams 2026
          </h1>
          <p className="mt-2.5 max-w-[640px] text-[15px] text-[#52525c]">
            Dates, eligibility criteria, syllabus, marking pattern, and official
            links for major national and state entrance exams in India.
          </p>
        </Container>
      </section>

      {/* Sharp Category Tab Strip */}
      <div className="sticky top-[64px] z-20 border-b border-[#e4e4e4] bg-white/95 backdrop-blur-md">
        <Container>
          <div
            role="tablist"
            aria-label="Exam categories"
            className="flex gap-1 overflow-x-auto no-scrollbar py-2"
          >
            {EXAM_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[44px] px-4 text-[12px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap cursor-pointer border transition-colors ${
                    active
                      ? "bg-[#011845] border-[#011845] text-white"
                      : "bg-white border-transparent text-[#52525c] hover:bg-[#e9f1ff] hover:text-[#004ce5]"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </Container>
      </div>

      {/* Exam Cards */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="space-y-6">
            {currentExams.map((exam) => (
              <article key={exam.name} className="border border-[#e4e4e4] bg-white">
                <div className="bg-[#011845] px-6 py-5 text-white flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-[var(--font-display)] text-[22px] sm:text-[24px] font-semibold">
                      {exam.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#7cc4ff]">
                      {exam.dates.map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={exam.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 self-start sm:self-center border border-white/30 px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-white hover:text-[#011845] transition-colors"
                  >
                    Official Site <ExternalLinkIcon size={13} />
                  </a>
                </div>

                <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Registration", value: exam.registration },
                    { label: "Eligibility", value: exam.eligibility },
                    { label: "Syllabus", value: exam.syllabus },
                    { label: "Exam Pattern", value: exam.pattern },
                    { label: "Colleges Accepting", value: exam.colleges },
                    { label: "Preparation Tips", value: exam.preparation },
                  ].map((field) => (
                    <div key={field.label}>
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#004ce5]">
                        {field.label}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.55] text-[#121212]">
                        {field.value}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Preparation Tips */}
          <div className="mt-14 border-t border-[#e4e4e4] pt-12">
            <h2 className="font-[var(--font-display)] text-[24px] font-semibold text-[#011845]">
              Exam Preparation Checklist
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PREP_TIPS.map((tip) => {
                const Icon = tip.Icon;
                return (
                  <Card key={tip.title} tone="subtle">
                    <Icon size={20} className="text-[#004ce5]" />
                    <h3 className="mt-3 text-[16px] font-semibold text-[#011845]">
                      {tip.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#52525c]">{tip.desc}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
