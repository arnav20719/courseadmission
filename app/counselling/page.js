"use client";

import { useState } from "react";
import {
  Container,
  SectionHeading,
  Card,
  Badge,
  Accordion,
  Button,
  Input,
  Select,
  Textarea,
  FieldLabel,
} from "../components/ui";
import {
  GraduationCapIcon,
  BookOpenIcon,
  BuildingIcon,
  CheckCircleIcon,
  WalletIcon,
  AwardIcon,
  ArrowRightIcon,
} from "../components/ui/Icons";

const COUNSELLING_TYPES = [
  {
    Icon: GraduationCapIcon,
    title: "Career Counselling",
    desc: "Choose the right career path based on your interests, strengths, and market demand after 10th, 12th, and graduation.",
    details: [
      "Identify your strengths and interests",
      "Explore Engineering, Medical, Management, Law, Design & Commerce",
      "Understand job market trends and future opportunities",
      "Get a personalized career roadmap",
    ],
  },
  {
    Icon: BookOpenIcon,
    title: "Course Selection",
    desc: "Compare degrees objectively—curriculum, career prospects, and expected return on investment.",
    details: [
      "B.Tech vs B.E. vs B.Sc · MBA vs M.Tech vs M.Com",
      "MBBS vs BDS vs BAMS",
      "BCA vs B.Sc CS vs B.Tech CS",
      "BBA vs B.Com vs BA Economics",
    ],
  },
  {
    Icon: BuildingIcon,
    title: "College Selection",
    desc: "Find colleges matching your preferences, budget, location, and academic goals across India.",
    details: [
      "IITs, NITs, IIITs, BITS, VIT, SRM, LPU",
      "AIIMS, CMC, Maulana Azad Medical College",
      "IIMs, XLRI, SPJIMR, FMS, NMIMS",
      "NLUs, NID, NIFT & IIT Design schools",
    ],
  },
  {
    Icon: CheckCircleIcon,
    title: "Admission Process",
    desc: "Step-by-step guidance through applications, entrance exams, counseling rounds, and document verification.",
    details: [
      "JEE Main, JEE Advanced, BITSAT, VITEEE, SRMJEEE",
      "NEET, AIIMS, JIPMER",
      "CAT, XAT, MAT, CMAT, GMAT, SNAP",
      "CLAT, AILET, NID DAT, UCEED",
    ],
  },
  {
    Icon: WalletIcon,
    title: "Scholarship Guidance",
    desc: "Explore government and institutional financial aid options to fund your higher education.",
    details: [
      "Bihar Student Credit Card (up to ₹4 lakh loan support)",
      "National Scholarship Portal (NSP)",
      "Merit-cum-Means & PMSSS scholarships",
      "College-specific merit scholarships",
    ],
  },
  {
    Icon: AwardIcon,
    title: "Exam Preparation",
    desc: "Actionable study plans, mock test schedules, and time-management guidance for major entrances.",
    details: [
      "JEE: Physics, Chemistry, Mathematics",
      "NEET: Physics, Chemistry, Biology",
      "CAT: VARC, DILR, Quantitative Aptitude",
      "CLAT & Design aptitude preparation",
    ],
  },
];

const EXPERTS = [
  {
    name: "Dr. Arnav Kumar",
    role: "Career Counselor & Education Consultant",
    experience: "15+ years",
    initials: "AK",
    bio: "PhD in Educational Psychology. Guided over 10,000+ students across Engineering, Medical, and Management streams.",
    expertise: ["Career Planning", "Stream Selection", "Assessment"],
    bg: "from-[#011845] to-[#004ce5]",
  },
  {
    name: "Prof. Rajesh Singh",
    role: "Senior Education Advisor",
    experience: "20+ years",
    initials: "RS",
    bio: "Former admission committee member specializing in IITs, NITs, BITS, and top private engineering admissions.",
    expertise: ["IIT/NIT Admissions", "JEE Prep", "College Selection"],
    bg: "from-[#00236e] to-[#0b7a8c]",
  },
  {
    name: "Ms. Priya Sharma",
    role: "College Admission Expert",
    experience: "12+ years",
    initials: "PS",
    bio: "MBA alumna specializing in management admissions, CAT strategy, and B-school selection for 5,000+ students.",
    expertise: ["MBA Admissions", "CAT/GMAT Prep", "B-School Selection"],
    bg: "from-[#011a53] to-[#148eff]",
  },
];

const FAQS = [
  {
    q: "Is the counselling free?",
    a: "Yes, our initial counselling session is completely free. We provide guidance on career options, course selection, and college choices at no cost.",
  },
  {
    q: "How long does the counselling session take?",
    a: "A typical counselling session lasts 30–45 minutes. We ensure all your queries are addressed thoroughly.",
  },
  {
    q: "Can I get counselling for my parents?",
    a: "Absolutely! Parents are welcome to join the counselling session. We believe parental guidance is essential for career decisions.",
  },
  {
    q: "Do you provide guidance for study abroad?",
    a: "Yes, we have specialized counselors for study abroad programs in USA, UK, Canada, Australia, and Germany.",
  },
];

export default function CounsellingPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    city: "",
    preferredTime: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  if (submitted) {
    return (
      <Container size="narrow" className="py-20 text-center">
        <div className="border border-[#bbf7d0] bg-[#dcfce7] p-10">
          <CheckCircleIcon size={44} className="mx-auto text-[#006624]" />
          <h1 className="mt-4 font-[var(--font-display)] text-[28px] font-semibold text-[#011845]">
            Request Submitted Successfully!
          </h1>
          <p className="mt-2 text-[15px] text-[#14532d]">
            Our counselling team will contact you within 24 hours.
          </p>
          <Button href="/" variant="primary" className="mt-6">
            Back to Home
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <div className="bg-white">
      <section className="subpage-hero-navy pt-14 pb-16 sm:pt-20 sm:pb-24 text-center text-white">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7cc4ff]">
            &lt; Free 1-on-1 Guidance &gt;
          </p>
          <h1 className="mx-auto mt-4 max-w-[780px] font-[var(--font-display)] text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.08]">
            Free Career Counselling
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] sm:text-[17px] text-white/85">
            Speak with experienced counselors about courses, cutoffs, budgets,
            and Bihar Student Credit Card eligibility—at zero cost.
          </p>
          <div className="mt-8">
            <Button href="#counselling-form" variant="light" size="lg">
              Book Free Session
              <ArrowRightIcon size={15} />
            </Button>
          </div>
        </Container>
      </section>

      {/* What We Offer */}
      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="What We Offer"
            title="Six Pillars of Admission Support"
            align="left"
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COUNSELLING_TYPES.map((item) => {
              const Icon = item.Icon;
              return (
                <Card key={item.title} className="flex flex-col">
                  <span className="flex h-11 w-11 items-center justify-center bg-[#e9f1ff] text-[#004ce5]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#52525c]">
                    {item.desc}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-[#e4e4e4] pt-4 text-[13px] text-[#3a3f4a]">
                    {item.details.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#004ce5]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Expert Counselors */}
      <section className="border-y border-[#e4e4e4] bg-[#fafaf9] py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Mentors"
            title="Our Expert Counselors"
            subtitle="Experienced education advisors dedicated to honest, student-first recommendations."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXPERTS.map((expert) => (
              <article key={expert.name} className="border border-[#e4e4e4] bg-white flex flex-col">
                <div className={`flex items-end justify-between bg-gradient-to-br ${expert.bg} p-6 text-white min-h-[130px]`}>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/80">
                      {expert.experience} experience
                    </p>
                    <h3 className="mt-1 font-[var(--font-display)] text-[21px] font-semibold">
                      {expert.name}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center border border-white/30 bg-white/15 font-[var(--font-display)] font-bold">
                    {expert.initials}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[13px] font-semibold text-[#004ce5]">{expert.role}</p>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#52525c]">{expert.bio}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {expert.expertise.map((skill) => (
                      <Badge key={skill} tone="neutral">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Counselling Request Form */}
      <section id="counselling-form" className="py-14 sm:py-20">
        <Container size="narrow">
          <Card className="border-t-4 border-t-[#004ce5]" padding="p-6 sm:p-10">
            <SectionHeading
              eyebrow="Schedule Call"
              title="Request a Free Counselling Session"
              subtitle="Fill the form below. Our expert counselor will contact you shortly."
            />

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="c-name" required>Full Name</FieldLabel>
                  <Input
                    id="c-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="c-phone" required>Mobile Number</FieldLabel>
                  <Input
                    id="c-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value.slice(0, 10) })
                    }
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="c-email" required>Email Address</FieldLabel>
                  <Input
                    id="c-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email address"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="c-course" required>Interested Course</FieldLabel>
                  <Select
                    id="c-course"
                    required
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  >
                    <option value="">Select Course</option>
                    <option value="Engineering (B.Tech/BE)">Engineering (B.Tech/BE)</option>
                    <option value="Medical (MBBS/BDS)">Medical (MBBS/BDS)</option>
                    <option value="Management (BBA/MBA)">Management (BBA/MBA)</option>
                    <option value="Computer Applications (BCA/MCA)">Computer Applications (BCA/MCA)</option>
                    <option value="Commerce (B.Com/M.Com)">Commerce (B.Com/M.Com)</option>
                    <option value="Arts (BA/MA)">Arts (BA/MA)</option>
                    <option value="Law (LLB/LLM)">Law (LLB/LLM)</option>
                    <option value="Design (B.Des/M.Des)">Design (B.Des/M.Des)</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="c-city" required>Your City</FieldLabel>
                  <Select
                    id="c-city"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  >
                    <option value="">Select City</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Patna">Patna</option>
                    <option value="Lucknow">Lucknow</option>
                    <option value="Chandigarh">Chandigarh</option>
                    <option value="Other">Other</option>
                  </Select>
                </div>
                <div>
                  <FieldLabel htmlFor="c-time">Preferred Call Time</FieldLabel>
                  <Select
                    id="c-time"
                    value={formData.preferredTime}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredTime: e.target.value })
                    }
                  >
                    <option value="">Select Time Slot</option>
                    <option value="Morning (10 AM - 12 PM)">Morning (10 AM - 12 PM)</option>
                    <option value="Afternoon (2 PM - 4 PM)">Afternoon (2 PM - 4 PM)</option>
                    <option value="Evening (5 PM - 7 PM)">Evening (5 PM - 7 PM)</option>
                  </Select>
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="c-msg">Your Query / Message</FieldLabel>
                <Textarea
                  id="c-msg"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your career concerns..."
                />
              </div>

              <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
                {loading ? "Submitting..." : "Request Free Counselling"}
                {!loading && <ArrowRightIcon size={15} />}
              </Button>
              <p className="text-center text-[12px] text-[#616161]">
                By submitting, you agree to our Terms of Use &amp; Privacy Policy.
              </p>
            </form>
          </Card>
        </Container>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#e4e4e4] bg-[#fafaf9] py-14 sm:py-20">
        <Container size="narrow">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-8">
            <Accordion items={FAQS} defaultOpenIndex={0} />
          </div>
        </Container>
      </section>
    </div>
  );
}
