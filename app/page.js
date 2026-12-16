"use client";

import { useState } from "react";
import Link from "next/link";
import AnimatedBanner from "./components/AnimatedBanner";
import {
  Button,
  Container,
  SectionHeading,
  Card,
  Badge,
  Accordion,
  Carousel,
  Input,
  Select,
  Reveal,
} from "./components/ui";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  ShieldIcon,
  LockIcon,
  PhoneIcon,
  SparkIcon,
  GraduationCapIcon,
  StethoscopeIcon,
  BriefcaseIcon,
  CodeIcon,
  WalletIcon,
  ScaleIcon,
  FlaskIcon,
  LeafIcon,
  AwardIcon,
  BarChartIcon,
} from "./components/ui/Icons";

const COURSES_LIST = [
  "Engineering (B.Tech)",
  "Medical (MBBS)",
  "Management (MBA/BBA)",
  "Computer Applications (BCA/MCA)",
  "Commerce (B.Com/M.Com)",
  "Arts (BA/MA)",
  "Law (LL.B)",
  "Pharmacy (B.Pharm)",
  "Agriculture (B.Sc)",
  "Nursing (B.Sc)",
  "Architecture (B.Arch)",
];

const BUDGETS_LIST = [
  "Under ₹50,000/year",
  "₹50,000 - ₹1,00,000/year",
  "₹1,00,000 - ₹2,00,000/year",
  "₹2,00,000 - ₹5,00,000/year",
  "Above ₹5,00,000/year",
  "Not sure / Any budget",
];

const MARQUEE_STREAMS = [
  "Engineering (B.Tech)",
  "Medical (MBBS / BDS)",
  "Management (MBA / BBA)",
  "Computer Applications (BCA / MCA)",
  "Bihar Student Credit Card",
  "Commerce (B.Com)",
  "Law (LL.B)",
  "Pharmacy (B.Pharm)",
  "Agriculture (B.Sc)",
  "Design & Architecture",
];

const EXAM_MARKS = [
  { name: "JEE MAIN", href: "/jee-main-2026" },
  { name: "NEET UG", href: "/neet-2026" },
  { name: "CAT 2026", href: "/cat-2026" },
  { name: "BITSAT", href: "/bitsat-2026" },
  { name: "CLAT UG", href: "/exams" },
  { name: "CUET 2026", href: "/exams" },
];

const VALUE_TABS = [
  {
    id: "shortlist",
    num: "01",
    label: "College Shortlisting",
    title: "Data-backed shortlists tailored to your rank and budget",
    desc: "Stop guessing across thousands of brochures. Our counselors map your entrance score, preferred state, and annual fee budget to colleges with verified eligibility and strong career outcomes.",
    points: [
      "Filter government and private colleges by state and stream",
      "Transparent tuition breakdown before you submit applications",
      "Realistic options across IITs, NITs, IIITs, AIIMS & top private campuses",
    ],
    primaryLabel: "Explore Colleges",
    primaryHref: "/colleges",
    secondaryLabel: "Book Free Counselling",
    secondaryHref: "/counselling",
  },
  {
    id: "credit-card",
    num: "02",
    label: "Bihar Credit Card",
    title: "Up to ₹4 Lakh education loan support for eligible Bihar students",
    desc: "Understand eligibility criteria, required documents, academic fee calculations, and repayment moratorium rules under the Bihar Student Credit Card Scheme—all in one verified directory.",
    points: [
      "Search eligible institutions across India by state and type",
      "0% interest subsidized support framework explained clearly",
      "Document checklist for General, OBC, SC/ST, EWS & female applicants",
    ],
    primaryLabel: "View Eligible Colleges",
    primaryHref: "/bihar-credit-card",
    secondaryLabel: "Check Scheme Guide",
    secondaryHref: "/bihar-credit-card",
  },
  {
    id: "compare",
    num: "03",
    label: "Direct Comparison",
    title: "Compare up to three colleges side by side before deciding",
    desc: "Put shortlisted colleges head-to-head on location, ownership type, stream focus, and annual tuition fee so students and parents can align on the right choice quickly.",
    points: [
      "Clean side-by-side matrix with instant add and remove controls",
      "Searchable catalog pulled directly from our live college database",
      "Zero bias—facts presented cleanly in one unified view",
    ],
    primaryLabel: "Open Compare Tool",
    primaryHref: "/compare",
    secondaryLabel: "Talk to Counselor",
    secondaryHref: "/counselling",
  },
];

const SECONDARY_STREAMS = [
  { name: "Management", count: "5,000+ Colleges", Icon: BriefcaseIcon, desc: "MBA, BBA & Executive programs" },
  { name: "Computer Applications", count: "2,500+ Colleges", Icon: CodeIcon, desc: "BCA, MCA & IT tracks" },
  { name: "Commerce", count: "4,000+ Colleges", Icon: WalletIcon, desc: "B.Com, Finance & CA prep" },
  { name: "Law", count: "800+ Colleges", Icon: ScaleIcon, desc: "LL.B & integrated BA LL.B" },
  { name: "Pharmacy", count: "1,500+ Colleges", Icon: FlaskIcon, desc: "B.Pharm & clinical research" },
  { name: "Agriculture", count: "800+ Colleges", Icon: LeafIcon, desc: "B.Sc Agriculture & agri-tech" },
];

const TOP_COLLEGES = [
  { name: "IIT Bombay", rank: "NIRF #3", stream: "Engineering", fees: "₹2.2L/year", placement: "₹25 LPA", tone: "blue" },
  { name: "IIT Delhi", rank: "NIRF #2", stream: "Engineering", fees: "₹2.2L/year", placement: "₹30 LPA", tone: "blue" },
  { name: "IIT Madras", rank: "NIRF #1", stream: "Engineering", fees: "₹2.2L/year", placement: "₹28 LPA", tone: "blue" },
  { name: "AIIMS Delhi", rank: "NIRF #1", stream: "Medical", fees: "₹7.7K/year", placement: "₹15 LPA", tone: "success" },
  { name: "IIM Ahmedabad", rank: "NIRF #1", stream: "Management", fees: "₹23L/year", placement: "₹32 LPA", tone: "warning" },
  { name: "NIT Trichy", rank: "NIRF #8", stream: "Engineering", fees: "₹1.5L/year", placement: "₹22 LPA", tone: "navy" },
];

const COUNSELORS = [
  {
    name: "Dr. Arnav Kumar",
    role: "Career Counselor & Education Consultant",
    exp: "15+ years experience",
    initials: "AK",
    bio: "PhD in Educational Psychology. Guided 10,000+ students across Engineering, Medical, and Management streams.",
    tags: ["Career Planning", "Stream Selection"],
    bg: "from-[#011845] to-[#004ce5]",
  },
  {
    name: "Prof. Rajesh Singh",
    role: "Senior Education Advisor",
    exp: "20+ years experience",
    initials: "RS",
    bio: "Former admission committee member specializing in IITs, NITs, BITS, and leading private engineering colleges.",
    tags: ["IIT / NIT Admissions", "JEE Strategy"],
    bg: "from-[#00236e] to-[#0b7a8c]",
  },
  {
    name: "Ms. Priya Sharma",
    role: "College Admission Expert",
    exp: "12+ years experience",
    initials: "PS",
    bio: "MBA alumna focused on management admissions, CAT preparation roadmaps, and B-school ROI comparisons.",
    tags: ["MBA Admissions", "B-School Selection"],
    bg: "from-[#011a53] to-[#148eff]",
  },
];

const EDITORIAL_GUIDES = [
  {
    tag: "ENGINEERING EXAM",
    title: "JEE Main 2026: Exam Dates, Pattern, Syllabus & Top NITs",
    summary: "Complete guide covering Session 1 & Session 2 timelines, marking scheme, eligibility criteria, and participating institutes.",
    href: "/jee-main-2026",
  },
  {
    tag: "MEDICAL EXAM",
    title: "NEET 2026: Eligibility, Marking Scheme & Top MBBS Seats",
    summary: "Everything PCB aspirants need to know for MBBS, BDS, BAMS, and nursing admissions across government and private colleges.",
    href: "/neet-2026",
  },
  {
    tag: "MANAGEMENT & CAREERS",
    title: "CAT 2026 & Career Roadmaps After 12th Standard",
    summary: "Explore exam timelines for top IIMs alongside stream-wise undergraduate options across PCM, PCB, Commerce, and Arts.",
    href: "/cat-2026",
  },
];

const HOME_FAQS = [
  {
    q: "Is admission guidance on CourseAdmission completely free?",
    a: "Yes. Initial career counseling, college shortlisting, exam guidance, and Bihar Student Credit Card information are 100% free for students and parents.",
  },
  {
    q: "Which colleges are covered under the Bihar Student Credit Card Scheme?",
    a: "Eligible government and private institutions across India offering approved programs are listed in our searchable Bihar Credit Card directory with state and type filters.",
  },
  {
    q: "How quickly will a counselor contact me after I submit the form?",
    a: "Our counseling team typically calls back within 24 hours during working hours (Monday to Saturday, 10:00 AM – 7:00 PM). You can also reach us directly at +91-8809976942.",
  },
  {
    q: "Can I compare fees and streams before choosing a college?",
    a: "Yes. Use our Compare Colleges tool to evaluate up to three institutions side by side on location, type, stream, and annual UG fees.",
  },
];

export default function Homepage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    course: "",
    interestedCollege: "",
    budget: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeTabId, setActiveTabId] = useState("shortlist");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          stream: formData.course,
          message: `Interested College: ${formData.interestedCollege || "Not specified"}, Budget: ${formData.budget || "Not specified"}`,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          phone: "",
          course: "",
          interestedCollege: "",
          budget: "",
        });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const activeTab = VALUE_TABS.find((t) => t.id === activeTabId) || VALUE_TABS[0];

  return (
    <>
      <AnimatedBanner />

      {/* 1. ARCHITECTURAL HERO (mirrors scaler.com white canvas + radial perspective streaks) */}
      <section className="hero-perspective-bg relative overflow-hidden border-b border-[#e4e4e4] pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div
          className="hero-rays pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <Container className="relative z-10 text-center">
          <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#004ce5]">
            &lt; Free 2026 Admission Guidance &gt;
          </p>

          <h1 className="mx-auto max-w-[980px] font-[var(--font-display)] text-[clamp(2.35rem,5.4vw,4.625rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[#011845]">
            Find the College{" "}
            <span className="inline-block bg-[#e9f1ff] px-2.5 py-0.5 text-[#011845]">
              Built
            </span>
            <br className="hidden sm:block" /> for the{" "}
            <span className="gradient-headline">Career You Want.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[640px] text-[15px] sm:text-[17px] leading-[1.6] text-[#3a3f4a]">
            Personalized counseling, verified fee structures, and side-by-side
            comparisons across 1,200+ Indian colleges—100% free for students and
            families.
          </p>

          {/* Subtle horizontal marquee echoing Scaler's "PROGRAMS" strip */}
          <div className="mx-auto mt-8 max-w-[780px]">
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#616161]">
              Streams &amp; Support
            </p>
            <div className="marquee-mask overflow-hidden">
              <div className="animate-marquee items-center gap-8 text-[13px] font-medium text-[#1f2937]">
                {[...MARQUEE_STREAMS, ...MARQUEE_STREAMS].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                    <span>{item}</span>
                    <span className="h-1 w-1 bg-[#004ce5]/40" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href="/colleges" variant="primary" size="lg">
              Explore Colleges
              <ArrowRightIcon size={15} />
            </Button>
            <Button href="#admission-form" variant="secondary" size="lg">
              Request a Callback
            </Button>
          </div>
        </Container>
      </section>

      {/* 2. ANCHORED SHOWCASE + LEAD CAPTURE FORM (replaces hero video banner with high-conversion form) */}
      <section id="admission-form" className="bg-white py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 border border-[#011845] bg-[#011845] lg:grid-cols-12">
            {/* Left Editorial Showcase Panel */}
            {/* TODO: Supply a high-resolution campus/mentorship banner photo in public/images/hero-campus.webp */}
            <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 lg:col-span-7 lg:p-12 text-white">
              <div>
                <Badge tone="outline-light" className="mb-5">
                  RG Arnav Edu Consultancy
                </Badge>
                <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                  Honest guidance before you lock in four years of your future.
                </h2>
                <p className="mt-4 max-w-[540px] text-[15px] leading-[1.6] text-white/75">
                  Share your preferred stream and budget to receive a focused
                  shortlist of colleges, cutoff expectations, and Bihar Student
                  Credit Card eligibility details directly from an advisor.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-3">
                {[
                  { icon: CheckCircleIcon, label: "Zero Fee", sub: "100% free counseling" },
                  { icon: ShieldIcon, label: "Verified Data", sub: "Updated 2026 info" },
                  { icon: PhoneIcon, label: "24h Callback", sub: "+91-8809976942" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="border border-white/15 bg-white/[0.04] p-4">
                      <Icon size={18} className="text-[#7cc4ff]" />
                      <p className="mt-2.5 text-[15px] font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="text-[12px] text-white/70">{item.sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Free Admission Guidance Form (exact original field names & API payload) */}
            <div className="bg-white p-7 sm:p-9 lg:col-span-5 lg:border-l border-[#e4e4e4]">
              <div className="mb-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">
                  Free Counseling Desk
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold leading-[1.2] text-[#011845]">
                  Get Free Admission Guidance
                </h3>
                <p className="mt-1 text-[13px] text-[#52525c]">
                  Fill the form. Our counselor will call you within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div
                  role="status"
                  className="border border-[#bbf7d0] bg-[#dcfce7] p-6 text-center text-[#006624]"
                >
                  <CheckCircleIcon size={32} className="mx-auto mb-2" />
                  <h4 className="text-[17px] font-semibold">Thank You!</h4>
                  <p className="mt-1 text-[13px]">
                    Our counselor will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <Input
                    type="text"
                    name="name"
                    aria-label="Full Name"
                    placeholder="Full Name *"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <Input
                    type="tel"
                    name="phone"
                    aria-label="Mobile Number"
                    placeholder="Mobile Number *"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <Select
                    name="course"
                    aria-label="Select Course"
                    required
                    value={formData.course}
                    onChange={handleChange}
                  >
                    <option value="">Select Course *</option>
                    {COURSES_LIST.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </Select>
                  <Input
                    type="text"
                    name="interestedCollege"
                    aria-label="Interested College"
                    placeholder="Interested College (Optional)"
                    value={formData.interestedCollege}
                    onChange={handleChange}
                  />
                  <Select
                    name="budget"
                    aria-label="Select Budget per year"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select Budget (per year)</option>
                    {BUDGETS_LIST.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </Select>
                  <Button
                    type="submit"
                    disabled={submitting}
                    variant="primary"
                    size="lg"
                    fullWidth
                  >
                    {submitting ? "Submitting..." : "Get Free Counseling"}
                    {!submitting && <ArrowRightIcon size={15} />}
                  </Button>
                </form>
              )}

              <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#616161]">
                <LockIcon size={12} />
                No spam. Your data is safe with us.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. ENTRANCE EXAM TRUST STRIP */}
      <section className="border-y border-[#e4e4e4] bg-[#fafaf9] py-6">
        <Container>
          <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#616161] shrink-0">
              2026 Exam Guides Covered
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5">
              {EXAM_MARKS.map((exam) => (
                <Link
                  key={exam.name}
                  href={exam.href}
                  className="font-[var(--font-display)] text-[14px] font-semibold tracking-[0.08em] text-[#52525c] hover:text-[#004ce5] transition-colors"
                >
                  {exam.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. MIDNIGHT-NAVY INTERACTIVE BAND (mirrors scaler.com "Built Different, Designed to Last") */}
      <section className="bg-[#00236e] py-16 sm:py-20 lg:py-24 text-white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Built Around Students"
                title="Built Clear, Designed to Guide"
                subtitle="Every stage of the Indian college admission journey—organized into one structured platform."
                align="left"
                tone="dark"
              />

              <div
                role="tablist"
                aria-label="Guidance features"
                className="mt-8 border-t border-white/15 divide-y divide-white/15"
              >
                {VALUE_TABS.map((tab) => {
                  const selected = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`flex w-full items-center justify-between gap-4 py-4 px-2 text-left min-h-[52px] cursor-pointer transition-colors ${
                        selected
                          ? "bg-white/[0.08] text-white border-l-2 border-l-[#148eff] pl-4"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-[var(--font-mono)] text-[12px] text-[#7cc4ff]">
                          {tab.num}
                        </span>
                        <span className="text-[15px] font-semibold">{tab.label}</span>
                      </span>
                      <ArrowRightIcon
                        size={15}
                        className={selected ? "text-[#7cc4ff]" : "opacity-40"}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                role="tabpanel"
                key={activeTab.id}
                className="animate-banner-in border border-white/15 bg-[#011845] p-7 sm:p-10"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7cc4ff]">
                  Step {activeTab.num} · {activeTab.label}
                </p>
                <h3 className="mt-3 font-[var(--font-display)] text-[24px] sm:text-[28px] font-medium leading-[1.2] text-white">
                  {activeTab.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/75">
                  {activeTab.desc}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/15 pt-6">
                  {activeTab.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-[14px] text-white/90"
                    >
                      <CheckCircleIcon
                        size={17}
                        className="mt-0.5 shrink-0 text-[#06b6d4]"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Button href={activeTab.primaryHref} variant="light" size="lg" fullWidth>
                    {activeTab.primaryLabel}
                  </Button>
                  <Button href={activeTab.secondaryHref} variant="primary" size="lg" fullWidth>
                    {activeTab.secondaryLabel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. STREAM EXPLORER BENTO GRID (mirrors scaler.com blue "Learning Labs" bento cards) */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Popular Courses"
              title="Explore Top Streams & Programs"
              subtitle="Strong placement records, verified eligibility, and structured options across every discipline."
              align="left"
            />
          </Reveal>

          {/* Flagship Dual Gradient Bento Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Link
              href="/engineering"
              className="bento-blue-card group flex min-h-[250px] flex-col justify-between p-7 sm:p-9 text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center bg-white/15 border border-white/25">
                    <GraduationCapIcon size={22} />
                  </span>
                  <ArrowUpRightIcon
                    size={22}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <h3 className="mt-6 font-[var(--font-display)] text-[26px] sm:text-[30px] font-medium leading-[1.15]">
                  Engineering (B.Tech / BE)
                </h3>
                <p className="mt-2 max-w-[440px] text-[14px] sm:text-[15px] text-white/85">
                  5,000+ colleges spanning IITs, NITs, IIITs, BITS, and private
                  institutes across Computer Science, ECE, Mechanical, and AI.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["IITs & NITs", "JEE Main", "BITSAT", "CSE / AI / ECE"].map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/30 bg-white/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>

            <Link
              href="/medical"
              className="bento-sky-card group flex min-h-[250px] flex-col justify-between p-7 sm:p-9 text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center bg-white/15 border border-white/25">
                    <StethoscopeIcon size={22} />
                  </span>
                  <ArrowUpRightIcon
                    size={22}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <h3 className="mt-6 font-[var(--font-display)] text-[26px] sm:text-[30px] font-medium leading-[1.15]">
                  Medical (MBBS / BDS / AYUSH)
                </h3>
                <p className="mt-2 max-w-[440px] text-[14px] sm:text-[15px] text-white/90">
                  1,200+ medical and healthcare colleges including AIIMS, state
                  government medical colleges, dental, nursing, and pharmacy.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["AIIMS", "NEET UG", "MBBS & BDS", "Nursing"].map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/35 bg-white/15 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </div>

          {/* 6 Hairline Stream Cards */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECONDARY_STREAMS.map((course) => {
              const Icon = course.Icon;
              return (
                <Link
                  key={course.name}
                  href={`/colleges?stream=${encodeURIComponent(course.name)}`}
                  className="group flex items-start justify-between gap-4 border border-[#e4e4e4] bg-white p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#004ce5]"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#e9f1ff] text-[#004ce5] transition-colors group-hover:bg-[#004ce5] group-hover:text-white">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#011845] group-hover:text-[#004ce5] transition-colors">
                        {course.name}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[#52525c]">{course.desc}</p>
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#616161]">
                        {course.count}
                      </p>
                    </div>
                  </div>
                  <ArrowRightIcon
                    size={16}
                    className="mt-1 shrink-0 text-[#9f9fa9] group-hover:text-[#004ce5] transition-colors"
                  />
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. TOP RANKED COLLEGES GRID */}
      <section className="border-y border-[#e4e4e4] bg-[#fafaf9] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Top Ranked"
              title="India's Premier Institutions"
              subtitle="Representative highlights based on NIRF Rankings 2026."
              align="left"
            />
            <Button href="/colleges" variant="secondary" size="md">
              View All Colleges
              <ArrowRightIcon size={14} />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOP_COLLEGES.map((college) => (
              <Card
                key={college.name}
                interactive
                className="flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Badge tone={college.tone}>{college.rank}</Badge>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#616161]">
                      {college.stream}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                    {college.name}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-[#e4e4e4] pt-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#616161]">
                      Annual Fees
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold text-[#011845]">
                      {college.fees}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#616161]">
                      Avg. Package
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[15px] font-semibold text-[#004ce5]">
                      <BarChartIcon size={14} />
                      {college.placement}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. IMPACT STATS STRIP + CALLOUT RIBBON (mirrors scaler.com overlapping 4-stat strip) */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Student Outcomes"
            title="Clarity matters more than brochures."
            subtitle="Structured support built to help students pick verified colleges with confidence."
            align="center"
          />

          <div className="mt-10 border border-[#011845] bg-[#011845]">
            {/* TODO: Replace gradient banner with campus/student group photograph */}
            <div className="relative overflow-hidden bg-[linear-gradient(135deg,#011845_0%,#003092_55%,#0b7a8c_100%)] px-6 pt-12 pb-16 sm:px-10">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7cc4ff]">
                    CourseAdmission By The Numbers
                  </p>
                  <p className="mt-2 font-[var(--font-display)] text-[22px] sm:text-[26px] font-medium text-white">
                    Trusted by students and parents across Bihar &amp; India.
                  </p>
                </div>
                <AwardIcon size={34} className="text-[#7cc4ff]/80 shrink-0" />
              </div>
            </div>

            <div className="-mt-8 mx-4 mb-4 sm:mx-6 sm:mb-6 grid grid-cols-2 lg:grid-cols-4 border border-[#e4e4e4] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#e4e4e4]">
              {[
                { val: "10,000+", label: "Students helped explore college and career options" },
                { val: "1,200+", label: "Colleges listed across Engineering, Medical & more" },
                { val: "100%", label: "Free initial admission counseling & shortlisting" },
                { val: "₹4 Lakh", label: "Bihar Student Credit Card education loan cap" },
              ].map((stat, idx) => (
                <div
                  key={stat.val}
                  className={`p-5 sm:p-7 ${idx === 1 ? "border-l border-[#e4e4e4] sm:border-l-0" : ""} ${idx === 3 ? "border-l border-[#e4e4e4] lg:border-l" : ""}`}
                >
                  <p className="font-[var(--font-display)] text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-none tracking-[-0.03em] text-[#004ce5]">
                    {stat.val}
                  </p>
                  <p className="mt-2.5 text-[12px] sm:text-[13px] leading-[1.45] text-[#52525c]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Ice-Blue Callout Ribbon */}
          <div className="callout-ribbon-bg mt-5 flex flex-col items-start justify-between gap-4 border border-[#c8daff] px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#004ce5] text-white">
                <SparkIcon size={17} />
              </span>
              <p className="text-[14px] sm:text-[16px] font-semibold text-[#011845]">
                Check colleges eligible under the Bihar Student Credit Card Scheme
              </p>
            </div>
            <Button href="/bihar-credit-card" variant="primary" size="md">
              Explore Eligible Colleges
            </Button>
          </div>
        </Container>
      </section>

      {/* 8. COUNSELORS CAROUSEL (mirrors scaler.com People section with original CourseAdmission team) */}
      <section className="border-y border-[#e4e4e4] bg-[#fafaf9] py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Expert Mentors"
            title="The Advisors Behind Your Shortlist"
            subtitle="Experienced educators and admission specialists helping students evaluate courses objectively."
            align="left"
          />

          <div className="mt-6">
            <Carousel label="Expert counselors">
              {COUNSELORS.map((person) => (
                <article
                  key={person.name}
                  className="flex h-full flex-col border border-[#e4e4e4] bg-white"
                >
                  {/* TODO: Replace monogram banner with counselor portrait photography */}
                  <div
                    className={`flex items-end justify-between bg-gradient-to-br ${person.bg} p-6 text-white min-h-[150px]`}
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                        {person.exp}
                      </p>
                      <h3 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold leading-tight">
                        {person.name}
                      </h3>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/30 bg-white/15 font-[var(--font-display)] text-[16px] font-bold">
                      {person.initials}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[13px] font-semibold text-[#004ce5]">
                        {person.role}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#52525c]">
                        {person.bio}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {person.tags.map((tag) => (
                        <Badge key={tag} tone="neutral">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </Carousel>
          </div>
        </Container>
      </section>

      {/* 9. EDITORIAL GUIDES & EXAMS DESK */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Resources & Exams"
              title="From the CourseAdmission Desk"
              subtitle="Concise guides on exam patterns, eligibility rules, and career paths after Class 12."
              align="left"
            />
            <Button href="/exams" variant="secondary" size="md">
              All 2026 Exams
              <ArrowRightIcon size={14} />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EDITORIAL_GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group flex flex-col justify-between border border-[#e4e4e4] bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#004ce5]"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">
                    {guide.tag}
                  </span>
                  <h3 className="mt-3 font-[var(--font-display)] text-[20px] font-semibold leading-[1.3] text-[#011845] group-hover:text-[#004ce5] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#52525c]">
                    {guide.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#011845] group-hover:text-[#004ce5]">
                  Read Guide <ArrowRightIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="border-t border-[#e4e4e4] bg-[#fafaf9] py-16 sm:py-20 lg:py-24">
        <Container size="narrow">
          <SectionHeading
            eyebrow="FAQ"
            title="Common Questions Answered"
            subtitle="Everything students and parents ask before starting their admission counseling."
          />
          <div className="mt-10">
            <Accordion items={HOME_FAQS} defaultOpenIndex={0} />
          </div>
        </Container>
      </section>
    </>
  );
}
