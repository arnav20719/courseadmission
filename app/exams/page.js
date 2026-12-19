"use client";

import Link from "next/link";
import { Container, Tabs } from "../components/ui";
import { ExternalLinkIcon } from "../components/ui/Icons";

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
      colleges: "NITs, IIITs, GFTIs, private engineering colleges",
      preparation: "NCERT books, previous 10 year papers, timed mocks",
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
      preparation: "Concept clarity, multi-step problems, past papers",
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
      preparation: "Speed, accuracy, and time management",
    },
    {
      name: "VITEEE 2026",
      dates: ["April 15–25, 2026"],
      registration: "Nov 2025 – March 2026",
      eligibility: "10+2 with PCM, 60% aggregate",
      syllabus: "11th & 12th NCERT",
      pattern: "125 MCQs, 2.5 hours, +1 for correct",
      website: "https://viteee.vit.ac.in",
      colleges: "VIT Vellore, Chennai, AP, Bhopal",
      preparation: "NCERT revision and mock tests",
    },
    {
      name: "SRMJEEE 2026",
      dates: ["April – June 2026 (Multiple phases)"],
      registration: "Nov 2025 – May 2026",
      eligibility: "10+2 with PCM, 60% aggregate",
      syllabus: "11th & 12th syllabus",
      pattern: "125 MCQs, 2.5 hours",
      website: "https://applications.srmist.edu.in",
      colleges: "SRM campuses across India",
      preparation: "NCERT and online mock tests",
    },
    {
      name: "COMEDK UGET 2026",
      dates: ["May 10, 2026"],
      registration: "Jan – March 2026",
      eligibility: "10+2 with PCM, 45% aggregate",
      syllabus: "2nd PUC syllabus",
      pattern: "180 MCQs, 3 hours",
      website: "https://comedk.org",
      colleges: "150+ private engineering colleges in Karnataka",
      preparation: "NCERT and previous year papers",
    },
    {
      name: "WBJEE 2026",
      dates: ["April 28, 2026"],
      registration: "Dec 2025 – Jan 2026",
      eligibility: "10+2 with PCM, 45% aggregate",
      syllabus: "West Bengal Board + NCERT",
      pattern: "155 MCQs, 2 Papers, 4 hours",
      website: "https://wbjeeb.nic.in",
      colleges: "Jadavpur University, IIEST Shibpur, state colleges",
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
      pattern: "200 MCQs, 180 to answer, 3hr 20min, +4 / -1",
      website: "https://neet.nta.nic.in",
      colleges: "AIIMS, JIPMER, all govt & private medical colleges",
      preparation: "NCERT line-by-line focus and mock tests",
    },
    {
      name: "AIIMS MBBS",
      dates: ["May 2026 (Same as NEET)"],
      registration: "Through NEET only",
      eligibility: "NEET qualified",
      syllabus: "NEET syllabus",
      pattern: "Same as NEET",
      website: "https://aiimsexams.ac.in",
      colleges: "All AIIMS campuses",
      preparation: "High accuracy in Biology and Physics",
    },
  ],
  management: [
    {
      name: "CAT 2026",
      dates: ["November 24, 2026"],
      registration: "August – September 2026",
      eligibility: "Bachelor's degree with 50% (45% for SC/ST)",
      syllabus: "VARC, DILR, Quantitative Aptitude",
      pattern: "66 questions, 2 hours, +3 / -1",
      website: "https://iimcat.ac.in",
      colleges: "20 IIMs and top B-schools",
      preparation: "Sectional mocks and RC practice",
    },
    {
      name: "XAT 2026",
      dates: ["January 4, 2026"],
      registration: "August – November 2025",
      eligibility: "Bachelor's degree (any discipline)",
      syllabus: "VA, DM, QA, GK",
      pattern: "100+ MCQs, 3 hours, +1 / -0.25",
      website: "https://xatonline.in",
      colleges: "XLRI, SPJIMR, XIMB, 150+ B-schools",
      preparation: "Decision Making caselets and past papers",
    },
    {
      name: "MAT 2026",
      dates: ["Feb, May, Sep, Dec 2026"],
      registration: "Open across cycles",
      eligibility: "Bachelor's degree",
      syllabus: "Language, Intelligence, Data, Math",
      pattern: "200 MCQs, 2.5 hours",
      website: "https://mat.aima.in",
      colleges: "600+ participating B-schools",
      preparation: "Speed and accuracy drills",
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
      preparation: "Mathematics fundamentals and reasoning",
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
      preparation: "Core CS subjects and calculus",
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
      colleges: "DU, BHU, Allahabad University, central/state univs",
      preparation: "NCERT Commerce textbooks",
    },
    {
      name: "CA Foundation",
      dates: ["June & December 2026"],
      registration: "January & July 2026",
      eligibility: "10+2 pass",
      syllabus: "Accounts, Law, Maths, Economics",
      pattern: "4 papers, 200 marks total structure",
      website: "https://icai.org",
      colleges: "ICAI registration",
      preparation: "ICAI study modules and practice manuals",
    },
  ],
  law: [
    {
      name: "CLAT 2026",
      dates: ["December 2026"],
      registration: "July – November 2026",
      eligibility: "10+2 with 45% (40% for SC/ST)",
      syllabus: "Legal Reasoning, Logical Reasoning, English, GK, Math",
      pattern: "120 MCQs, 2 hours, +1",
      website: "https://consortiumofnlus.ac.in",
      colleges: "22 NLUs + participating private law colleges",
      preparation: "Passage reading and legal current affairs",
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
      preparation: "English comprehension and legal reasoning",
    },
  ],
  design: [
    {
      name: "NID DAT 2026",
      dates: ["Prelims: Jan 2026 · Mains: Apr 2026"],
      registration: "September – November 2025",
      eligibility: "10+2 pass",
      syllabus: "Design Aptitude, Creativity, Drawing",
      pattern: "MCQs + Subjective drawing",
      website: "https://nid.edu",
      colleges: "NID Ahmedabad, Bengaluru, Gandhinagar",
      preparation: "Sketching and observation exercises",
    },
    {
      name: "UCEED 2026",
      dates: ["January 2026"],
      registration: "October – November 2025",
      eligibility: "10+2 pass",
      syllabus: "Visualization, Observation, Design, Drawing",
      pattern: "MCQs + Numerical + Drawing",
      website: "https://uceed.iitb.ac.in",
      colleges: "IIT Bombay, Guwahati, Hyderabad, IIITDM Jabalpur",
      preparation: "Spatial reasoning and past papers",
    },
  ],
};

const PREP_CHECKLIST = [
  { num: "01", title: "Weekly schedule", desc: "Split study blocks by subject weightage and review days." },
  { num: "02", title: "NCERT base", desc: "Finish core NCERT chapters before third-party reference sets." },
  { num: "03", title: "Timed revision", desc: "Run 3 to 4 structured revision cycles ahead of exam month." },
  { num: "04", title: "Mock analysis", desc: "Attempt 20 to 30 timed papers and log recurring mistakes." },
];

export default function ExamsPage() {
  const tabItems = EXAM_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.name,
    content: (
      <div className="space-y-6">
        {(EXAMS_DATA[cat.id] || []).map((exam) => (
          <article key={exam.name} className="overflow-hidden border border-[#e2e8f0] bg-white">
            <div className="flex flex-col gap-3 bg-[#0f172a] px-6 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-[20px] sm:text-[22px] font-bold text-white">
                  {exam.name}
                </h2>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-mono-num text-[12px] text-[#93c5fd]">
                  {exam.dates.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
              <a
                href={exam.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 self-start sm:self-center rounded-[6px] border border-white/30 px-3.5 text-[12.5px] font-semibold text-white hover:bg-white hover:text-[#0f172a] transition-colors"
              >
                Official site <ExternalLinkIcon size={13} />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#e2e8f0]">
              {[
                { label: "Registration", value: exam.registration },
                { label: "Eligibility", value: exam.eligibility },
                { label: "Syllabus", value: exam.syllabus },
                { label: "Exam Pattern", value: exam.pattern },
                { label: "Institutions", value: exam.colleges },
                { label: "Preparation", value: exam.preparation },
              ].map((field) => (
                <div key={field.label} className="border-r border-b border-[#e2e8f0] p-4 sm:p-5">
                  <h3 className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1d4ed8]">
                    {field.label}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#0f172a]">
                    {field.value}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    ),
  }));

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
              <li className="font-semibold text-[#0f172a]">Exams</li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            Entrance exams <span className="headline-italic">2026.</span>
          </h1>
          <p className="mt-2.5 max-w-[640px] text-[15px] text-[#475569]">
            Dates, eligibility, syllabus outlines, marking patterns, and official
            links grouped by stream. Verify final schedules on each official exam portal.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container className="space-y-14">
          <Tabs items={tabItems} label="Exam categories" />

          <div className="border-t border-[#e2e8f0] pt-12">
            <span className="eyebrow">Preparation checklist</span>
            <h2 className="mt-3 font-display text-[24px] font-extrabold text-[#0f172a]">
              Four practical habits before exam month.
            </h2>
            <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0]">
              {PREP_CHECKLIST.map((tip) => (
                <li key={tip.num} className="border-r border-b border-[#e2e8f0] bg-white p-5">
                  <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8]">
                    {tip.num}
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-bold text-[#0f172a]">
                    {tip.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                    {tip.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </div>
  );
}
