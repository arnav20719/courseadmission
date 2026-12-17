import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import { queryColleges, getBsccEligibleList } from "@/lib/colleges-data";
import HeroSearch from "./components/HeroSearch";
import StreamExplorer from "./components/StreamExplorer";
import EnquiryForm from "./components/EnquiryForm";
import {
  Section,
  SectionHeading,
  Card,
  Badge,
  Button,
  Stat,
  Stepper,
  Accordion,
  Reveal,
} from "./components/ui";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  MapPinIcon,
  BuildingIcon,
} from "./components/ui/Icons";

export const revalidate = 3600;

const SHOW_STORIES = false;

const STREAM_METADATA = {
  Engineering: {
    exams: "JEE Main, JEE Advanced, BITSAT, State CETs",
    summary:
      "Explore IITs, NITs, IIITs, state technical universities, and AICTE-approved engineering and polytechnic colleges.",
  },
  Medical: {
    exams: "NEET UG, NEET PG, INI-CET",
    summary:
      "Compare AIIMS, government medical colleges, dental schools, nursing institutes, and AYUSH colleges.",
  },
  Management: {
    exams: "CAT, XAT, MAT, CMAT, IPMAT",
    summary:
      "Browse IIMs, university management departments, BBA programs, and PGDM institutes across India.",
  },
  "Computer Applications": {
    exams: "CUET UG, NIMCET, University Entrances",
    summary:
      "Find BCA, MCA, and software-focused degree programs matched to your eligibility and budget.",
  },
  Commerce: {
    exams: "CUET UG, University Merit Lists",
    summary:
      "Compare B.Com (Hons), B.Com, M.Com, and finance colleges across central and state universities.",
  },
  Law: {
    exams: "CLAT, AILET, MH CET Law, CUET",
    summary:
      "Explore National Law Universities, integrated BA LL.B (5-year), and 3-year LL.B colleges.",
  },
  Pharmacy: {
    exams: "GPAT, NEET / State Pharmacy Counselling",
    summary:
      "Browse PCI-approved B.Pharm, D.Pharm, and M.Pharm institutions across government and private campuses.",
  },
  Agriculture: {
    exams: "ICAR AIEEA, State Agriculture Entrances",
    summary:
      "Discover B.Sc Agriculture, horticulture, forestry, and veterinary universities nationwide.",
  },
};

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    tag: "2 minutes",
    title: "Share your marks and budget.",
    description:
      "Tell us your Class 12 stream, entrance score or expected range, preferred state, and annual fee comfort.",
  },
  {
    number: "02",
    tag: "Verified data",
    title: "We shortlist fitting colleges.",
    description:
      "Counsellors match your profile against verified institutions, including Bihar Student Credit Card eligibility.",
  },
  {
    number: "03",
    tag: "Side by side",
    title: "You compare your options.",
    description:
      "Review location, management type, accreditation, and annual fee records before locking a preference list.",
  },
  {
    number: "04",
    tag: "Guided support",
    title: "We help you apply smoothly.",
    description:
      "Get step-by-step guidance on counselling registration, document checklists, and education loan paperwork.",
  },
];

const WHY_TRUST_BLOCKS = [
  {
    num: "01",
    title: "100% Free Admission Counselling.",
    desc: "Students and parents get clear 1-on-1 phone and WhatsApp guidance without consultation fees.",
  },
  {
    num: "02",
    title: "Dedicated Bihar Credit Card Directory.",
    desc: "Search all listed eligible institutions across India with state, district, and management filters.",
  },
  {
    num: "03",
    title: "Side-by-Side College Comparison.",
    desc: "Evaluate multiple institutions together on stream, ownership type, city, and fee structure.",
  },
  {
    num: "04",
    title: "Nationwide Institutional Coverage.",
    desc: "Browse government, aided, and private colleges indexed across Indian states and union territories.",
  },
  {
    num: "05",
    title: "2026 Exam & After-12th Guides.",
    desc: "Keep track of JEE Main, NEET UG, CAT, and BITSAT schedules alongside Class 12 course roadmaps.",
  },
  {
    num: "06",
    title: "Instant Q&A Assistant.",
    desc: "Use the built-in Admission Assistant anytime for quick answers on fees, exams, and loan rules.",
  },
];

const EXAM_CARDS = [
  {
    title: "JEE Main 2026.",
    tag: "Engineering",
    desc: "Dates, NCERT syllabus coverage, marking pattern, and NIT/IIIT eligibility.",
    href: "/jee-main-2026",
  },
  {
    title: "NEET UG 2026.",
    tag: "Medical",
    desc: "MBBS, BDS, BAMS, and nursing exam structure, eligibility, and counselling overview.",
    href: "/neet-2026",
  },
  {
    title: "CAT 2026.",
    tag: "Management",
    desc: "Exam sections, percentiles, and IIM / MBA admission timeline guidance.",
    href: "/cat-2026",
  },
  {
    title: "BITSAT 2026.",
    tag: "Engineering",
    desc: "Computer-based test format, eligibility rules, and BITS campus overview.",
    href: "/bitsat-2026",
  },
];

const GUIDE_CARDS = [
  {
    title: "Courses After 12th.",
    eyebrow: "Stream Guide",
    desc: "Structured overview of undergraduate degrees across PCM, PCB, Commerce, and Humanities.",
    href: "/courses-after-12th",
  },
  {
    title: "Careers After 12th.",
    eyebrow: "Career Roadmap",
    desc: "Compare long-term career tracks, entrance exams, and degree durations before deciding.",
    href: "/careers-after-12th",
  },
  {
    title: "Bihar Student Credit Card.",
    eyebrow: "Education Loan",
    desc: "Check scheme rules, document requirements, and eligible colleges across 34 states & UTs.",
    href: "/bihar-credit-card",
  },
];

const HOME_FAQS = [
  {
    q: "Is admission guidance on CourseAdmission free?",
    a: "Yes. Career counselling, college shortlisting, exam information, and Bihar Student Credit Card assistance are free for students and parents.",
  },
  {
    q: "How many colleges are included in the directory?",
    a: "You can browse our entire directory of institutions across India, filter by state, stream, district, and management type, and check Bihar Student Credit Card eligibility.",
  },
  {
    q: "How soon do counsellors respond after an enquiry?",
    a: `Our team reaches out ${SITE.callbackPromise} during working hours (Mon–Sat, 10:00 AM – 7:00 PM), or you can call ${SITE.phone} directly.`,
  },
  {
    q: "Can I compare colleges before taking admission?",
    a: "Yes. Use our Compare Colleges page to view institutions side by side by state, stream, ownership type, and available fee records.",
  },
];

export default async function HomePage() {
  const [allData, bsccList, ...streamResults] = await Promise.all([
    queryColleges({ page: 1, limit: 6 }),
    getBsccEligibleList(),
    ...STREAMS.map((st) => queryColleges({ stream: st.name, page: 1, limit: 6 })),
  ]);

  const totalColleges = allData.pagination.total;
  const totalBscc = bsccList.length;
  const totalStates = allData.facets.states.length;
  const featuredColleges = allData.colleges.slice(0, 6);

  const streamPanels = STREAMS.map((st, idx) => {
    const res = streamResults[idx];
    const meta = STREAM_METADATA[st.name] || {
      exams: "CUET & National / State Entrances",
      summary: `Browse verified ${st.name} institutions across India.`,
    };
    const numericFees = res.colleges
      .map((c) => c.fees_ug_inr)
      .filter((v) => typeof v === "number" && v > 0);
    const feeRangeLabel =
      numericFees.length > 0
        ? `₹${Math.min(...numericFees).toLocaleString()} – ₹${Math.max(
            ...numericFees
          ).toLocaleString()} / yr`
        : null;

    return {
      ...st,
      count: res.pagination.total,
      colleges: res.colleges.slice(0, 4),
      exams: meta.exams,
      summary: meta.summary,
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

      {/* 1. HERO SECTION */}
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              <Badge tone="marigold">
                Admissions 2026 · Free Guidance for Class 12 &amp; Parents
              </Badge>

              <h1 className="font-[var(--font-display)] text-[clamp(2.25rem,4.6vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#162120]">
                Choose your next college{" "}
                <span className="text-[#0f5c56] underline decoration-[#f59e0b] decoration-4 underline-offset-4">
                  with clear data
                </span>
                .
              </h1>

              <p className="max-w-[600px] text-[16px] sm:text-[17.5px] leading-[1.6] text-[#4b5856]">
                Search {totalColleges.toLocaleString()}+ institutions across India,
                verify {totalBscc.toLocaleString()} Bihar Student Credit Card
                eligible colleges, and speak free with an admission counsellor.
              </p>

              <HeroSearch states={allData.facets.states} />

              <div className="grid grid-cols-2 gap-6 border-t border-[#e3ddd1] pt-6 sm:grid-cols-3">
                <Stat
                  value={`${totalColleges.toLocaleString()}+`}
                  label="Indexed colleges"
                  footnote="Across AISHE & BSCC lists"
                />
                <Stat
                  value={totalBscc.toLocaleString()}
                  label="BSCC eligible colleges"
                  footnote="State-wise filter enabled"
                />
                <Stat
                  value={`${totalStates}`}
                  label="States & UTs covered"
                  footnote="Free guidance nationwide"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <EnquiryForm
                source="hero"
                title="Get free admission counselling."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-STEP PROCESS */}
      <Section tone="white" border>
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <SectionHeading
              eyebrow="Simple 4-Step Process"
              title="From marks to confirmed admission."
              subtitle="A clear, pressure-free roadmap built for Indian Class 12 students and families."
              align="left"
            />
            <Button href="/counselling" variant="secondary" size="md">
              Start 2-step counselling <ArrowRightIcon size={14} />
            </Button>
          </div>
          <Stepper steps={HOW_IT_WORKS_STEPS} />
        </Reveal>
      </Section>

      {/* 3. STREAM EXPLORER (TABBED) */}
      <Section tone="paper">
        <Reveal>
          <div className="mb-8">
            <SectionHeading
              eyebrow="Stream Explorer"
              title="Explore colleges by academic stream."
              subtitle="Switch tabs to inspect institution counts, relevant entrance exams, and real colleges in each field."
              align="left"
            />
          </div>
          <StreamExplorer streamPanels={streamPanels} />
        </Reveal>
      </Section>

      {/* 4. BIHAR STUDENT CREDIT CARD FEATURE BAND */}
      <Section tone="teal">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge tone="marigold">Bihar Student Credit Card Scheme</Badge>
              <h2 className="font-[var(--font-display)] text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.15] text-white">
                Check {totalBscc.toLocaleString()} BSCC-approved colleges across India.
              </h2>
              <p className="max-w-[600px] text-[15.5px] leading-[1.65] text-white/85">
                Filter eligible government, private, and deemed institutions by
                state, district, and accreditation before planning up to ₹4 Lakh
                education loan support under MNSSBY.
              </p>
              <ul className="grid grid-cols-1 gap-2 pt-1 text-[14px] text-white/90 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={16} className="text-[#fcd34d] shrink-0" />
                  State-wise &amp; district-wise filters
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={16} className="text-[#fcd34d] shrink-0" />
                  College codes, emails &amp; accreditation info
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Button href="/bihar-credit-card" variant="accent" size="lg">
                Browse BSCC Directory ({totalBscc.toLocaleString()})
                <ArrowRightIcon size={16} />
              </Button>
              <Button href="/bihar-credit-card-eligible" variant="outline-light" size="md">
                View Bihar State Colleges
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 5. SIX NUMBERED TRUST BLOCKS */}
      <Section tone="surface" border>
        <Reveal>
          <SectionHeading
            eyebrow="Why Students Trust Us"
            title="Transparent tools, practical guidance."
            subtitle="Everything we offer is focused on helping families make confident college choices."
            align="left"
            className="mb-10"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_TRUST_BLOCKS.map((item) => (
              <Card key={item.num} tone="light" className="flex flex-col gap-3">
                <span className="font-[var(--font-mono)] text-[13px] font-semibold text-[#0f5c56]">
                  {item.num}
                </span>
                <h3 className="font-[var(--font-display)] text-[19px] font-semibold text-[#162120]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#4b5856]">
                  {item.desc}
                </p>
              </Card>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* 6. FEATURED COLLEGES FROM DATABASE */}
      <Section tone="paper">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <SectionHeading
              eyebrow="College Directory"
              title="Browse colleges across India."
              subtitle="Open any college card to inspect details, compare options, or talk to a counsellor."
              align="left"
            />
            <Button href="/colleges" variant="secondary" size="md">
              Explore all {totalColleges.toLocaleString()} colleges
              <ArrowRightIcon size={14} />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredColleges.map((college) => (
              <Link
                key={college.id}
                href={`/colleges/${college.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#e3ddd1] bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#0f5c56]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      tone={
                        college.type?.toLowerCase().includes("gov")
                          ? "success"
                          : "teal"
                      }
                    >
                      <BuildingIcon size={12} />
                      {college.type || "College"}
                    </Badge>
                    <span className="text-[12px] font-medium text-[#62706e]">
                      {college.stream}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-[19px] font-semibold leading-[1.3] text-[#162120] group-hover:text-[#0f5c56] transition-colors">
                    {college.name}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#e3ddd1] pt-3.5 text-[13px] text-[#4b5856]">
                  <span className="flex items-center gap-1.5 truncate">
                    <MapPinIcon size={14} className="shrink-0 text-[#0f5c56]" />
                    <span className="truncate">
                      {college.city ? `${college.city}, ` : ""}
                      {college.state}
                    </span>
                  </span>
                  <span className="shrink-0 font-semibold text-[#0f5c56]">
                    View details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* 7. EXAMS & AFTER-12TH GUIDES */}
      <Section tone="white" border>
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Entrance Exams 2026"
                title="Key exam guides."
                align="left"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {EXAM_CARDS.map((exam) => (
                  <Link key={exam.href} href={exam.href} className="group block">
                    <Card interactive tone="paper" className="h-full">
                      <Badge tone="teal">{exam.tag}</Badge>
                      <h3 className="mt-3 font-[var(--font-display)] text-[18px] font-semibold text-[#162120] group-hover:text-[#0f5c56]">
                        {exam.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4b5856]">
                        {exam.desc}
                      </p>
                    </Card>
                  </Link>
                ))}
              </div>
              <Button href="/exams" variant="ghost" size="sm">
                View all entrance exams <ArrowRightIcon size={14} />
              </Button>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Student Resources"
                title="Planning after Class 12."
                align="left"
              />
              <div className="space-y-4">
                {GUIDE_CARDS.map((guide) => (
                  <Link key={guide.href} href={guide.href} className="group block">
                    <Card interactive className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">
                          {guide.eyebrow}
                        </span>
                        <h3 className="mt-1 font-[var(--font-display)] text-[18px] font-semibold text-[#162120] group-hover:text-[#0f5c56]">
                          {guide.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.55] text-[#4b5856]">
                          {guide.desc}
                        </p>
                      </div>
                      <ArrowUpRightIcon
                        size={18}
                        className="mt-1 shrink-0 text-[#62706e] group-hover:text-[#0f5c56]"
                      />
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Optional Student Stories — intentionally hidden until verified story records exist */}
      {SHOW_STORIES && <Section tone="paper" />}

      {/* 8. FAQ & CALLBACK CTA */}
      <Section tone="paper">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Common Questions"
                title="Frequently asked questions."
                align="left"
                className="mb-6"
              />
              <Accordion items={HOME_FAQS} defaultOpenIndex={0} />
            </div>

            <div className="lg:col-span-5">
              <Card tone="teal" className="space-y-5">
                <Badge tone="marigold">Free 1-on-1 Session</Badge>
                <h2 className="font-[var(--font-display)] text-[26px] font-semibold leading-[1.15] text-white">
                  Prefer talking directly with a counsellor?
                </h2>
                <p className="text-[14.5px] leading-[1.6] text-white/85">
                  Share your Class 12 stream, target cities, and budget in 2
                  quick steps—or message us on WhatsApp for immediate support.
                </p>
                <div className="flex flex-col gap-3 pt-1">
                  <Button href="/counselling" variant="accent" size="lg" fullWidth>
                    Open Counselling Brief
                    <ArrowRightIcon size={15} />
                  </Button>
                  <Button
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline-light"
                    size="md"
                    fullWidth
                  >
                    Chat on WhatsApp ({SITE.phone})
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
