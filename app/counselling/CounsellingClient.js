"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import {
  Container,
  Section,
  SectionHeading,
  Card,
  Chip,
  Button,
  Input,
  Select,
  Textarea,
  FieldLabel,
  FieldError,
  Accordion,
} from "../components/ui";
import {
  CheckCircleIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "../components/ui/Icons";

const BUDGET_RANGES = [
  "Under ₹50,000 / year",
  "₹50,000 – ₹1,00,000 / year",
  "₹1,00,000 – ₹2,50,000 / year",
  "₹2,50,000 – ₹5,00,000 / year",
  "Above ₹5,00,000 / year",
  "Need Bihar Credit Card / Loan guidance",
];

const POPULAR_STATES = [
  "Bihar",
  "Uttar Pradesh",
  "Delhi",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Madhya Pradesh",
  "West Bengal",
  "Punjab",
  "Rajasthan",
  "Open to any state",
];

const EXAMS = [
  "12th Board Merit Only",
  "JEE Main",
  "NEET UG",
  "CUET UG",
  "BITSAT",
  "CAT / MAT / CMAT",
  "CLAT",
  "Other State Entrance",
];

const FAQS = [
  {
    q: "Is counselling on CourseAdmission free?",
    a: "Yes. Initial phone and WhatsApp sessions for stream shortlisting, college comparison, and BSCC eligibility checks carry no counselling fee.",
  },
  {
    q: "Can parents join the counselling call?",
    a: "Yes. Families often join together so annual budgets, hostel costs, and loan paperwork are clear upfront.",
  },
  {
    q: "How fast will I get a callback?",
    a: `Our team responds ${SITE.callbackPromise} during working hours (${SITE.hours}). You can also call ${SITE.phone} directly.`,
  },
];

export default function CounsellingClient({ totalBscc = 0, totalColleges = 0 }) {
  const [step, setStep] = useState(1);
  const [showOptional, setShowOptional] = useState(false);
  const [formData, setFormData] = useState({
    role: "Student",
    name: "",
    phone: "",
    stream: "",
    state: "",
    budget: "",
    exam: "",
    score: "",
    cityPreference: "",
    notes: "",
  });
  const [errors, setErrors] = useState({ name: "", phone: "", form: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const pillars = [
    {
      num: "01",
      title: "Stream shortlisting",
      desc: "Map Engineering, Medical, Management, BCA, Commerce, Law, Pharmacy, and Agriculture options against Class 12 marks.",
    },
    {
      num: "02",
      title: "College verification",
      desc: `Review ownership type, location, and affiliation across ${totalColleges.toLocaleString("en-IN")} indexed institutions.`,
    },
    {
      num: "03",
      title: "Bihar Student Credit Card",
      desc: `Check institution eligibility across ${totalBscc.toLocaleString("en-IN")} BSCC-listed records and prepare MNSSBY documents.`,
    },
    {
      num: "04",
      title: "Exam & application dates",
      desc: "Track JEE Main, NEET UG, CAT, BITSAT, JoSAA, and state counselling deadlines.",
    },
  ];

  const validateStep1 = () => {
    const cleanName = formData.name.trim();
    let nameErr = "";
    let phoneErr = "";

    if (!cleanName || cleanName.length < 3 || cleanName.length > 50 || !/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      nameErr = "Enter a valid full name (3–50 letters).";
    }
    if (!/^\d{10}$/.test(formData.phone)) {
      phoneErr = "Enter a valid 10-digit mobile number.";
    }

    if (nameErr || phoneErr) {
      setErrors({ name: nameErr, phone: phoneErr, form: "" });
      return false;
    }
    setErrors({ name: "", phone: "", form: "" });
    return true;
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep1()) {
      setStep(1);
      return;
    }

    setLoading(true);
    setErrors((prev) => ({ ...prev, form: "" }));

    const messageParts = [
      `Applicant: ${formData.role}`,
      formData.state ? `Preferred State: ${formData.state}` : null,
      formData.budget ? `Budget: ${formData.budget}` : null,
      formData.exam ? `Exam: ${formData.exam}` : null,
      formData.score ? `Score/Marks: ${formData.score}` : null,
      formData.cityPreference ? `City/Colleges: ${formData.cityPreference}` : null,
      formData.notes ? `Notes: ${formData.notes}` : null,
    ].filter(Boolean);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone,
          stream: formData.stream || null,
          message: messageParts.join(" | "),
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const data = await response.json().catch(() => null);
        setErrors((prev) => ({
          ...prev,
          form: data?.error || "Submission failed. Please try again.",
        }));
      }
    } catch {
      setErrors((prev) => ({
        ...prev,
        form: "Network error. Please check your connection and try again.",
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#0f172a] py-12 md:py-16 text-white border-b border-white/10">
        <Container>
          <div className="max-w-[700px] space-y-4">
            <span className="eyebrow-dark">Free 1-on-1 guidance</span>
            <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08] text-white">
              Admission counselling for{" "}
              <span className="headline-italic-dark">2026.</span>
            </h1>
            <p className="text-[15.5px] leading-[1.6] text-[#cbd5e1]">
              Share your stream, marks, and budget in two short steps. Our desk
              calls back {SITE.callbackPromise} during {SITE.hours}.
            </p>
          </div>
        </Container>
      </section>

      <Section tone="surface" id="counselling-form" border>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0f172a] px-6 py-4 text-white">
                <div>
                  <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#93c5fd]">
                    Step {step} of 2
                  </p>
                  <h2 className="mt-1 font-display text-[19px] font-bold text-white">
                    {submitted
                      ? "Counselling request received"
                      : step === 1
                      ? "Who is applying"
                      : "Course, budget & exam details"}
                  </h2>
                </div>
                {!submitted && (
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-1.5 w-10 bg-[#3b82f6]" />
                    <span className={`h-1.5 w-10 ${step === 2 ? "bg-[#3b82f6]" : "bg-white/25"}`} />
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-6 text-center space-y-4">
                    <CheckCircleIcon size={40} className="mx-auto text-[#166534]" />
                    <h3 className="font-display text-[24px] font-bold text-[#0f172a]">
                      Request confirmed
                    </h3>
                    <p className="mx-auto max-w-[460px] text-[14.5px] text-[#475569]">
                      Thank you, <strong>{formData.name}</strong>. A counsellor will
                      call <span className="font-mono-num font-semibold text-[#0f172a]">{formData.phone}</span>{" "}
                      {SITE.callbackPromise}.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <Button href="/colleges" variant="primary" size="md">
                        Browse colleges
                      </Button>
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={() => {
                          setSubmitted(false);
                          setStep(1);
                        }}
                      >
                        Submit another brief
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    {errors.form && (
                      <div
                        role="alert"
                        className="mb-5 rounded-[6px] border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-[13.5px] font-medium text-[#b91c1c]"
                      >
                        {errors.form}
                      </div>
                    )}

                    {step === 1 ? (
                      <form onSubmit={handleNextStep} noValidate className="space-y-5">
                        <div>
                          <FieldLabel required>I am a</FieldLabel>
                          <div className="flex flex-wrap gap-2">
                            {["Student", "Parent"].map((role) => (
                              <Chip
                                key={role}
                                active={formData.role === role}
                                onClick={() => setFormData({ ...formData, role })}
                              >
                                {role}
                              </Chip>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <FieldLabel htmlFor="c-name" required>
                              Full name
                            </FieldLabel>
                            <Input
                              id="c-name"
                              type="text"
                              autoComplete="name"
                              placeholder="Enter 3–50 letters"
                              value={formData.name}
                              hasError={Boolean(errors.name)}
                              onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                if (errors.name) setErrors({ ...errors, name: "" });
                              }}
                            />
                            <FieldError>{errors.name}</FieldError>
                          </div>

                          <div>
                            <FieldLabel htmlFor="c-phone" required>
                              10-digit mobile number
                            </FieldLabel>
                            <Input
                              id="c-phone"
                              type="tel"
                              inputMode="numeric"
                              autoComplete="tel-national"
                              maxLength={10}
                              placeholder="9876543210"
                              value={formData.phone}
                              hasError={Boolean(errors.phone)}
                              onChange={(e) => {
                                setFormData({
                                  ...formData,
                                  phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                                });
                                if (errors.phone) setErrors({ ...errors, phone: "" });
                              }}
                              className="font-mono-num"
                            />
                            <FieldError>{errors.phone}</FieldError>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e8f0] pt-5">
                          <span className="text-[12.5px] text-[#475569]">
                            Next: stream, state, budget &amp; marks (optional)
                          </span>
                          <Button type="submit" variant="primary" size="lg">
                            Continue to step 2
                            <ArrowRightIcon size={15} />
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <FieldLabel htmlFor="c-stream">Target stream</FieldLabel>
                            <Select
                              id="c-stream"
                              value={formData.stream}
                              onChange={(e) =>
                                setFormData({ ...formData, stream: e.target.value })
                              }
                            >
                              <option value="">Select stream (optional)</option>
                              {STREAMS.map((st) => (
                                <option key={st.key} value={st.name}>
                                  {st.name}
                                </option>
                              ))}
                              <option value="Arts / Design / Other">Arts / Design / Other</option>
                            </Select>
                          </div>

                          <div>
                            <FieldLabel htmlFor="c-state">Preferred state</FieldLabel>
                            <Select
                              id="c-state"
                              value={formData.state}
                              onChange={(e) =>
                                setFormData({ ...formData, state: e.target.value })
                              }
                            >
                              <option value="">Select state (optional)</option>
                              {POPULAR_STATES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </Select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <FieldLabel htmlFor="c-budget">Annual fee budget</FieldLabel>
                            <Select
                              id="c-budget"
                              value={formData.budget}
                              onChange={(e) =>
                                setFormData({ ...formData, budget: e.target.value })
                              }
                            >
                              <option value="">Select budget range</option>
                              {BUDGET_RANGES.map((b) => (
                                <option key={b} value={b}>
                                  {b}
                                </option>
                              ))}
                            </Select>
                          </div>

                          <div>
                            <FieldLabel htmlFor="c-exam">Entrance exam</FieldLabel>
                            <Select
                              id="c-exam"
                              value={formData.exam}
                              onChange={(e) =>
                                setFormData({ ...formData, exam: e.target.value })
                              }
                            >
                              <option value="">Select exam</option>
                              {EXAMS.map((ex) => (
                                <option key={ex} value={ex}>
                                  {ex}
                                </option>
                              ))}
                            </Select>
                          </div>
                        </div>

                        <div>
                          <FieldLabel htmlFor="c-score">
                            12th percentage / exam score or rank
                          </FieldLabel>
                          <Input
                            id="c-score"
                            type="text"
                            placeholder="e.g. 84% in PCM or 92 percentile in JEE Main"
                            value={formData.score}
                            onChange={(e) =>
                              setFormData({ ...formData, score: e.target.value })
                            }
                          />
                        </div>

                        <div className="border-t border-[#e2e8f0] pt-4">
                          <button
                            type="button"
                            aria-expanded={showOptional}
                            onClick={() => setShowOptional((v) => !v)}
                            className="text-[13.5px] font-semibold text-[#1d4ed8] hover:underline cursor-pointer"
                          >
                            {showOptional
                              ? "− Hide additional notes"
                              : "+ Add preferred cities or questions"}
                          </button>

                          {showOptional && (
                            <div className="mt-4 space-y-4">
                              <div>
                                <FieldLabel htmlFor="c-city">
                                  Preferred cities or colleges
                                </FieldLabel>
                                <Input
                                  id="c-city"
                                  type="text"
                                  placeholder="e.g. Patna, Pune, Bengaluru"
                                  value={formData.cityPreference}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      cityPreference: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <FieldLabel htmlFor="c-notes">Specific questions</FieldLabel>
                                <Textarea
                                  id="c-notes"
                                  rows={3}
                                  placeholder="BSCC eligibility, hostel availability, or cutoffs..."
                                  value={formData.notes}
                                  onChange={(e) =>
                                    setFormData({ ...formData, notes: e.target.value })
                                  }
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-5">
                          <Button
                            type="button"
                            variant="subtle"
                            size="md"
                            onClick={() => setStep(1)}
                          >
                            <ChevronLeftIcon size={15} />
                            Back
                          </Button>
                          <Button type="submit" disabled={loading} variant="primary" size="lg">
                            {loading ? "Submitting..." : "Submit counselling brief"}
                            {!loading && <ArrowRightIcon size={15} />}
                          </Button>
                        </div>
                      </form>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <Card tone="navy" className="space-y-4">
              <span className="eyebrow-dark">Direct line</span>
              <h3 className="font-display text-[20px] font-bold text-white">
                Prefer to call directly?
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#cbd5e1]">
                Available {SITE.hours}. Free guidance with zero consultation fee.
              </p>
              <div className="space-y-2.5 pt-1">
                <Button href={SITE.phoneHref} variant="primary" size="md" fullWidth>
                  <PhoneIcon size={15} />
                  <span className="font-mono-num">{SITE.phone}</span>
                </Button>
                <a
                  href={`${SITE.whatsapp}?text=${encodeURIComponent(
                    "Hello, I would like free admission counselling."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[6px] border border-white/30 px-5 text-[14px] font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  Message on WhatsApp
                </a>
              </div>
            </Card>

            <Card tone="white">
              <h3 className="font-mono-num text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                Prepare before your call
              </h3>
              <ul className="mt-3 divide-y divide-[#e2e8f0] text-[13.5px]">
                <li className="py-2.5">
                  <Link href="/compare" className="font-semibold text-[#0f172a] hover:text-[#1d4ed8]">
                    Compare shortlisted colleges →
                  </Link>
                </li>
                <li className="py-2.5">
                  <Link href="/bihar-credit-card" className="font-semibold text-[#0f172a] hover:text-[#1d4ed8]">
                    Check BSCC eligibility list →
                  </Link>
                </li>
                <li className="py-2.5">
                  <Link href="/courses-after-12th" className="font-semibold text-[#0f172a] hover:text-[#1d4ed8]">
                    Browse courses after 12th →
                  </Link>
                </li>
              </ul>
            </Card>
          </aside>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Scope"
          title="Four things our desk covers."
          className="mb-8"
        />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0]">
          {pillars.map((item) => (
            <li key={item.num} className="border-r border-b border-[#e2e8f0] bg-white p-6">
              <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8]">
                {item.num}
              </span>
              <h3 className="mt-4 font-display text-[18px] font-bold text-[#0f172a]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                {item.desc}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface" border>
        <div className="max-w-[820px]">
          <SectionHeading
            eyebrow="FAQ"
            title="Counselling questions."
            className="mb-6"
          />
          <Accordion items={FAQS} defaultOpenIndex={0} />
        </div>
      </Section>
    </div>
  );
}
