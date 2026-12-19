import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import { queryColleges, getBsccEligibleList } from "@/lib/colleges-data";
import { getSiteStats } from "@/lib/site-stats";
import HeroSearch from "./components/HeroSearch";
import StreamExplorer from "./components/StreamExplorer";
import EnquiryForm from "./components/EnquiryForm";
import BsccMiniChecker from "./components/BsccMiniChecker";
import CollegeCard from "./components/CollegeCard";
import {
  Section,
  SectionHeading,
  Button,
  Stepper,
  Accordion,
  Reveal,
  CountUp,
} from "./components/ui";
import {
  ArrowRightIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./components/ui/Icons";

export const revalidate = 3600;

const DATA_SOURCES = [
  { name: "AISHE", note: "Institutional codes" },
  { name: "NIRF", note: "Ranked listings" },
  { name: "NAAC", note: "Accreditation grades" },
  { name: "NBA", note: "Program tags" },
  { name: "BSCC Portal", note: "Bihar Student Credit Card" },
];

const STREAM_METADATA = {
  Engineering: {
    exams: "JEE Main, JEE Advanced, BITSAT, State CETs",
    summary:
      "Public and private B.Tech, B.E., and polytechnic institutions indexed by state, university affiliation, and ownership.",
    checks: [
      "Verify AICTE approval, affiliating university, and active branch intake.",
      "Compare tuition separately from hostel and exam fees across 4 years.",
      "Confirm Bihar Student Credit Card (BSCC) code if applying under MNSSBY.",
    ],
  },
  Medical: {
    exams: "NEET UG, NEET PG, INI-CET",
    summary:
      "Medical, dental, nursing, and AYUSH colleges filtered by government or private ownership and location.",
    checks: [
      "Check NMC / DCI / INC recognition status before counselling choice-filling.",
      "Review state-quota versus All India quota fee slabs and bond clauses.",
      "Confirm teaching hospital bed capacity and clinical rotation history.",
    ],
  },
  Management: {
    exams: "CAT, XAT, MAT, CMAT, IPMAT",
    summary:
      "University management departments, BBA tracks, and PGDM institutes across Indian states.",
    checks: [
      "Distinguish UGC-recognized MBA degrees from AICTE-approved PGDM diplomas.",
      "Compare total program cost including hostel, immersion, and placement fees.",
      "Verify NAAC grade and recent graduating batch records directly on site.",
    ],
  },
  "Computer Applications": {
    exams: "CUET UG, NIMCET, University Entrances",
    summary:
      "BCA, MCA, and software degree programs matched to state preference, eligibility, and budget.",
    checks: [
      "Confirm Mathematics / Computer Science eligibility rules for your board.",
      "Inspect lab syllabus coverage (programming, DBMS, cloud, project semesters).",
      "Check whether the college appears in the active BSCC directory for loans.",
    ],
  },
  Commerce: {
    exams: "CUET UG, University Merit Lists",
    summary:
      "B.Com (Hons), B.Com, M.Com, and finance colleges across central, state, and private universities.",
    checks: [
      "Review honours specialization options in accounting, banking, or taxation.",
      "Check CUET subject mapping requirements and university cutoff lists.",
      "Compare annual fee records and exam schedules for CA/CS preparation.",
    ],
  },
  Law: {
    exams: "CLAT, AILET, MH CET Law, CUET",
    summary:
      "National Law Universities, 5-year integrated BA LL.B programs, and 3-year LL.B colleges.",
    checks: [
      "Verify Bar Council of India (BCI) approval on the official college page.",
      "Check moot court facilities, internship cell rules, and semester structure.",
      "Review domicile reservations and total residential fee requirements.",
    ],
  },
  Pharmacy: {
    exams: "GPAT, NEET / State Pharmacy Counselling",
    summary:
      "B.Pharm, D.Pharm, and M.Pharm institutions indexed across government and private campuses.",
    checks: [
      "Confirm Pharmacy Council of India (PCI) approval for the admission year.",
      "Compare laboratory infrastructure and hospital/industry training tie-ups.",
      "Check state-level pharmacy counselling deadlines alongside BSCC eligibility.",
    ],
  },
  Agriculture: {
    exams: "ICAR AIEEA, State Agriculture Entrances",
    summary:
      "B.Sc Agriculture, horticulture, forestry, and veterinary universities nationwide.",
    checks: [
      "Verify ICAR accreditation status if planning postgraduate exams later.",
      "Check state agriculture entrance exam dates and domicile eligibility.",
      "Review field-work farms, research stations, and annual tuition records.",
    ],
  },
};

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    tag: "Search",
    title: "Filter by stream and state.",
    description:
      "Use the directory search to narrow institutions by course area, city, district, ownership type, and NAAC or BSCC flags.",
  },
  {
    number: "02",
    tag: "Shortlist",
    title: "Verify codes and accreditation.",
    description:
      "Open individual records to inspect AISHE/BSCC codes, affiliating university, establishment year, and listed website.",
  },
  {
    number: "03",
    tag: "Compare",
    title: "Line up up to three colleges.",
    description:
      "Put shortlisted options side by side in the comparison table on location, stream, ownership type, and available fee records.",
  },
  {
    number: "04",
    tag: "Counsellor",
    title: "Speak with our desk free.",
    description:
      "Call or request a callback to review cutoffs, application timelines, and BSCC document checklists with a counsellor.",
  },
];

const EXAM_ROWS = [
  {
    name: "JEE Main 2026",
    stream: "Engineering",
    desc: "Session dates, PCM eligibility rules, marking scheme, and NIT/IIIT admission track.",
    href: "/jee-main-2026",
  },
  {
    name: "NEET 2026",
    stream: "Medical",
    desc: "MBBS, BDS, AYUSH, and nursing exam pattern, syllabus outline, and seat counselling.",
    href: "/neet-2026",
  },
  {
    name: "CAT 2026",
    stream: "Management",
    desc: "VARC, DILR, and QA structure, eligibility, and IIM / MBA admission timeline.",
    href: "/cat-2026",
  },
  {
    name: "BITSAT 2026",
    stream: "Engineering",
    desc: "Computer-based test format, PCM score requirements, and BITS campus overview.",
    href: "/bitsat-2026",
  },
];

const HOME_FAQS = [
  {
    q: "Is admission guidance on CourseAdmission free?",
    a: "Yes. Career counselling, college shortlisting, exam information, and Bihar Student Credit Card guidance are free for students and parents.",
  },
  {
    q: "Where do the college counts and accreditation tags come from?",
    a: "Counts are computed from the merged AISHE higher-education explorer export and the Bihar Student Credit Card (MNSSBY) eligible-institution list in this repository. Accreditation tags appear only when present in those source records.",
  },
  {
    q: "How soon do counsellors respond after an enquiry?",
    a: `Our team responds ${SITE.callbackPromise} during working hours (${SITE.hours}), or you can call ${SITE.phone} directly.`,
  },
  {
    q: "Can I compare colleges before taking admission?",
    a: "Yes. Add up to three colleges to the Compare table to view location, stream, ownership type, and available fee records side by side.",
  },
];

export default async function HomePage() {
  const [stats, featuredRes, bsccList, ...streamResults] = await Promise.all([
    getSiteStats(),
    queryColleges({ page: 1, limit: 6, bsccOnly: true, naacOnly: true }),
    getBsccEligibleList(),
    ...STREAMS.map((st) => queryColleges({ stream: st.name, page: 1, limit: 4 })),
  ]);

  const featuredColleges = featuredRes.colleges.slice(0, 6);
  const initialBsccSamples = bsccList
    .filter((row) => row.State === "Bihar")
    .slice(0, 4);
  const topStates = stats.statesByCount.slice(0, 12);
  const maxStateCount = topStates[0]?.count || 1;

  const streamPanels = STREAMS.map((st, idx) => {
    const res = streamResults[idx];
    const meta = STREAM_METADATA[st.name] || {
      exams: "CUET & National / State Entrances",
      summary: `Browse indexed ${st.name} institutions across India.`,
      checks: [
        "Verify statutory approval and university affiliation.",
        "Review annual tuition alongside hostel and exam costs.",
        "Check active BSCC code eligibility before applying.",
      ],
    };
    const numericFees = res.colleges
      .map((c) => c.fees_ug_inr)
      .filter((v) => typeof v === "number" && v > 0);
    const feeRangeLabel =
      numericFees.length > 0
        ? `₹${Math.min(...numericFees).toLocaleString("en-IN")} – ₹${Math.max(
            ...numericFees
          ).toLocaleString("en-IN")} / yr`
        : null;

    return {
      ...st,
      count: res.pagination.total,
      colleges: res.colleges.slice(0, 2),
      exams: meta.exams,
      summary: meta.summary,
      checks: meta.checks,
      feeRangeLabel,
    };
  });

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.name,
    alternateName: SITE.tagline,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. HERO — 7/5 SPLIT */}
      <section className="w-full bg-white border-b border-[#e2e8f0] py-12 md:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left 7 cols */}
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow">
                Admissions 2026 · AISHE &amp; BSCC Verified Data
              </span>

              <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0f172a]">
                Choose your college on{" "}
                <span className="headline-italic">verified data.</span>
              </h1>

              <p className="max-w-[580px] text-[16px] sm:text-[17px] leading-[1.6] text-[#475569]">
                Search {stats.totalColleges.toLocaleString("en-IN")} indexed Indian
                institutions, check {stats.totalBscc.toLocaleString("en-IN")} Bihar
                Student Credit Card records, and speak with an admission counsellor
                free.
              </p>

              <HeroSearch states={stats.states} />

              {/* Mono Stat Strip with 1px Vertical Dividers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[#e2e8f0] pt-6 gap-y-5 sm:gap-y-0 sm:divide-x sm:divide-[#e2e8f0]">
                <div className="sm:pr-6">
                  <p className="font-mono-num text-[clamp(1.65rem,2.4vw,2rem)] font-semibold leading-none text-[#0f172a]">
                    {stats.totalColleges.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-2 text-[13px] font-medium text-[#475569]">
                    Indexed colleges
                  </p>
                </div>
                <div className="sm:px-6">
                  <p className="font-mono-num text-[clamp(1.65rem,2.4vw,2rem)] font-semibold leading-none text-[#0f172a]">
                    {stats.totalBscc.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-2 text-[13px] font-medium text-[#475569]">
                    BSCC eligible colleges
                  </p>
                </div>
                <div className="sm:pl-6">
                  <p className="font-mono-num text-[clamp(1.65rem,2.4vw,2rem)] font-semibold leading-none text-[#0f172a]">
                    {stats.totalStates}
                  </p>
                  <p className="mt-2 text-[13px] font-medium text-[#475569]">
                    States &amp; UTs covered
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 cols — Navy-header Counselling Intake Card */}
            <div className="lg:col-span-5">
              <EnquiryForm
                source="hero"
                title="Get free admission counselling"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DATA SOURCES STRIP */}
      <section
        aria-label="Data sources"
        className="w-full bg-[#f8fafc] border-b border-[#e2e8f0] py-8"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="shrink-0">
              <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                Compiled from public datasets
              </p>
              <p className="mt-1 font-mono-num text-[12px] text-[#0f172a]">
                Data as of {stats.asOfLabel}
              </p>
            </div>
            <ul className="flex flex-wrap lg:flex-nowrap items-center gap-x-7 gap-y-3">
              {DATA_SOURCES.map((src) => (
                <li key={src.name} className="flex flex-col shrink-0">
                  <span className="font-display text-[14.5px] font-bold tracking-[-0.015em] text-[#0f172a] whitespace-nowrap">
                    {src.name}
                  </span>
                  <span className="text-[11.5px] text-[#475569] whitespace-nowrap">
                    {src.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (01–04) */}
      <Section tone="white">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-10">
            <SectionHeading
              eyebrow="01 · How it works"
              title="From marks to a clear"
              accent="shortlist."
              subtitle="Four plain steps using indexed records before you commit to applications or fee deposits."
            />
            <Button href="/counselling" variant="secondary" size="md">
              Start counselling brief
              <ArrowRightIcon size={14} />
            </Button>
          </div>
          <Stepper steps={HOW_IT_WORKS_STEPS} />
        </Reveal>
      </Section>

      {/* 4. STREAM EXPLORER — UNDERLINE TABBED SHOWCASE */}
      <Section tone="surface" border>
        <Reveal>
          <div className="mb-8">
            <SectionHeading
              eyebrow="02 · Stream explorer"
              title="Inspect institutions by stream."
              subtitle="Select an academic stream to view live record counts, entrance exams, and what to verify before applying."
            />
          </div>
          <StreamExplorer streamPanels={streamPanels} />
        </Reveal>
      </Section>

      {/* 5. BSCC FLAGSHIP BAND (NAVY) */}
      <Section tone="navy">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="eyebrow-dark">
                03 · Bihar Student Credit Card
              </span>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.55rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
                Check eligibility across{" "}
                <span className="headline-italic-dark">
                  {stats.totalBscc.toLocaleString("en-IN")}
                </span>{" "}
                BSCC colleges.
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#cbd5e1]">
                Search the merged MNSSBY eligible-institution list by state,
                district, college name, or portal code before planning up to ₹4
                Lakh education loan support.
              </p>

              <dl className="grid grid-cols-2 gap-6 border-t border-white/15 pt-5">
                <div>
                  <dt className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-[#94a3b8]">
                    States / UTs
                  </dt>
                  <dd className="mt-1 font-mono-num text-[22px] font-semibold text-white">
                    {stats.totalBsccStates}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-[#94a3b8]">
                    Max loan cap
                  </dt>
                  <dd className="mt-1 font-mono-num text-[22px] font-semibold text-white">
                    ₹4 Lakh
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="/bihar-credit-card" variant="primary" size="md">
                  Full BSCC guide
                  <ArrowRightIcon size={15} />
                </Button>
                <Button
                  href="/bihar-credit-card-eligible"
                  variant="outline-light"
                  size="md"
                >
                  Bihar state table
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BsccMiniChecker
                initialSamples={initialBsccSamples}
                totalBscc={stats.totalBscc}
              />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 6. COLLEGES BY STATE — HORIZONTAL BAR LIST (DATA AS DESIGN) */}
      <Section tone="white">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-5">
              <SectionHeading
                eyebrow="04 · Geographic spread"
                title="Colleges by state."
                subtitle={`Top 12 of ${stats.totalStates} Indian states and union territories ranked by total indexed institutions.`}
              />
              <Button href="/colleges" variant="secondary" size="md">
                {`View all ${stats.totalStates} states & UTs`}
                <ArrowRightIcon size={14} />
              </Button>
              <p className="text-[12px] text-[#475569]">
                Note: The explorer dataset and BSCC portal export are deduplicated
                by normalized state, district, and institution name.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#e2e8f0] divide-y divide-[#e2e8f0]">
              {topStates.map((entry, idx) => {
                const widthPct = Math.max(
                  4,
                  Math.round((entry.count / maxStateCount) * 100)
                );
                return (
                  <Link
                    key={entry.state}
                    href={`/colleges?state=${encodeURIComponent(entry.state)}`}
                    className="group grid grid-cols-12 items-center gap-3 py-3.5 transition-colors hover:bg-[#f8fafc] px-2 -mx-2"
                  >
                    <span className="col-span-1 font-mono-num text-[11.5px] font-medium text-[#64748b]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="col-span-5 sm:col-span-4 text-[14px] font-semibold text-[#0f172a] group-hover:text-[#1d4ed8] truncate">
                      {entry.state}
                    </span>
                    <span className="col-span-4 sm:col-span-5 h-2.5 bg-[#f1f5f9] overflow-hidden">
                      <span
                        className="block h-full bg-[#1d4ed8] transition-colors group-hover:bg-[#0f172a]"
                        style={{ width: `${widthPct}%` }}
                      />
                    </span>
                    <span className="col-span-2 text-right font-mono-num text-[13px] font-semibold text-[#0f172a]">
                      {entry.count.toLocaleString("en-IN")}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 7. FEATURED COLLEGES (EQUAL-HEIGHT HAIRLINE CARDS) */}
      <Section tone="surface" border>
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-9">
            <SectionHeading
              eyebrow="05 · Directory sample"
              title="BSCC & NAAC listed institutions."
              subtitle="Sample records carrying both BSCC eligibility and NAAC accreditation data in the merged dataset."
            />
            <Button
              href="/colleges?bscc=true&naac=true"
              variant="secondary"
              size="md"
            >
              Browse full directory
              <ArrowRightIcon size={14} />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </Reveal>
      </Section>

      {/* 8. EXAMS DESK — EDITORIAL HAIRLINE ROWS */}
      <Section tone="white">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-5">
              <SectionHeading
                eyebrow="06 · Exams desk"
                title="2026 entrance exam guides."
                subtitle="Key timelines, exam patterns, eligibility criteria, and syllabus notes without clutter."
              />
              <Button href="/exams" variant="secondary" size="md">
                All entrance exams
                <ArrowRightIcon size={14} />
              </Button>
            </div>

            <div className="lg:col-span-8 border-t border-[#e2e8f0] divide-y divide-[#e2e8f0]">
              {EXAM_ROWS.map((exam, idx) => (
                <Link
                  key={exam.href}
                  href={exam.href}
                  className="group flex flex-col gap-2 py-5 px-2 -mx-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6 transition-colors hover:bg-[#f8fafc]"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8] pt-1 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-[19px] font-bold text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors">
                          {exam.name}
                        </h3>
                        <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.06em] text-[#475569]">
                          {exam.stream}
                        </span>
                      </div>
                      <p className="mt-1 text-[14px] leading-[1.55] text-[#475569]">
                        {exam.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRightIcon
                    size={16}
                    className="shrink-0 text-[#475569] group-hover:text-[#1d4ed8] group-hover:translate-x-0.5 transition-all"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 9. NUMBERS AT SCALE MODULE */}
      <Section tone="surface" border>
        <Reveal>
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Dataset at scale"
              title="Every figure comes from live files."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0] bg-white">
              {[
                {
                  value: stats.totalColleges,
                  label: "Indexed institutions",
                  sub: "Deduplicated across sources",
                },
                {
                  value: stats.totalBscc,
                  label: "BSCC eligible records",
                  sub: `${stats.totalBsccStates} states & UTs represented`,
                },
                {
                  value: stats.totalGovernment,
                  label: "Government institutions",
                  sub: "Central, state & national importance",
                },
                {
                  value: stats.totalNaac,
                  label: "NAAC accredited records",
                  sub: "Where grade/tag is listed",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border-r border-b border-[#e2e8f0] p-6 sm:p-8"
                >
                  <p className="font-mono-num text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] text-[#0f172a]">
                    <CountUp value={item.value} />
                  </p>
                  <p className="mt-3 text-[14px] font-semibold text-[#0f172a]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[12.5px] text-[#475569]">{item.sub}</p>
                </div>
              ))}
            </div>

            <p className="font-mono-num text-[12px] text-[#475569]">
              Source: Merged india-college-explorer.json ({stats.raw.explorerCount.toLocaleString("en-IN")} rows, {stats.raw.explorerStates} states/UTs) and bihar-credit-card-colleges.json ({stats.raw.bsccJsonCount.toLocaleString("en-IN")} rows, {stats.raw.bsccJsonStates} states/UTs) via lib/site-stats.js, data as of {stats.asOfLabel}.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* 10. REVIEWS — Intentionally omitted until real approved review records exist in the database. */}

      {/* 11. CLOSING CTA BAND (NAVY) */}
      <Section tone="navy">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[640px] space-y-3">
              <span className="eyebrow-dark">Free 1-on-1 counselling</span>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-white">
                Talk through your shortlist on a short free call.
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#cbd5e1]">
                Call {SITE.phone} during {SITE.hours}, message us on WhatsApp,
                or submit your profile for a callback {SITE.callbackPromise}.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Button href="/counselling" variant="primary" size="lg">
                Book Free Call
                <ArrowRightIcon size={15} />
              </Button>
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] border border-white/35 px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                <PhoneIcon size={16} />
                <span className="font-mono-num">{SITE.phone}</span>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] border border-white/35 px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                <WhatsAppIcon size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 12. FAQ ACCORDION */}
      <Section tone="white">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-3">
              <SectionHeading
                eyebrow="FAQ"
                title="Common questions."
                subtitle="Plain answers on data sources, counselling fees, and comparison tools."
              />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={HOME_FAQS} defaultOpenIndex={0} />
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
