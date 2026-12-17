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
  GraduationCapIcon,
  BookOpenIcon,
  BuildingIcon,
  WalletIcon,
} from "../components/ui/Icons";

const PILLARS = [
  {
    num: "01",
    Icon: GraduationCapIcon,
    title: "Career & Stream Shortlisting",
    desc: "Compare Engineering, Medical, Management, BCA, Commerce, Law, Pharmacy, and Agriculture tracks against your marks.",
  },
  {
    num: "02",
    Icon: BuildingIcon,
    title: "Honest College Selection",
    desc: "Review government, aided, and private colleges across Indian states filtered by real tuition and ownership type.",
  },
  {
    num: "03",
    Icon: WalletIcon,
    title: "Bihar Student Credit Card",
    desc: "Check institution eligibility across 4,238 listed BSCC colleges and understand loan document checklists.",
  },
  {
    num: "04",
    Icon: BookOpenIcon,
    title: "Application & Exam Timelines",
    desc: "Stay ahead of JEE Main, NEET UG, CAT, BITSAT, JoSAA, and state counselling deadlines.",
  },
];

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
  "Delhi NCR",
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
    q: "Is counselling on CourseAdmission really free?",
    a: "Yes. Initial phone and WhatsApp sessions for stream shortlisting, college comparison, and BSCC eligibility checks are 100% free.",
  },
  {
    q: "Can parents join the counselling call?",
    a: "Yes. Most families prefer speaking together so fee budgets, hostel preferences, and loan paperwork are clear upfront.",
  },
  {
    q: "How fast will I get a callback?",
    a: `Our team responds ${SITE.callbackPromise} during working hours (Mon–Sat, 10 AM – 7 PM IST). You can also call ${SITE.phone} directly.`,
  },
];

export default function CounsellingPage() {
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
    if (validateStep1()) {
      setStep(2);
    }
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
    <div className="bg-[#faf7f2]">
      {/* Header Band */}
      <section className="teal-band-bg py-14 sm:py-18 text-white">
        <Container>
          <div className="max-w-[720px] space-y-4">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#fcd34d]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#f59e0b]" aria-hidden="true" />
              Free 1-on-1 Guidance
            </span>
            <h1 className="font-[var(--font-display)] text-[clamp(2.1rem,4vw,3.2rem)] font-semibold leading-[1.1]">
              Free admission counselling for 2026.
            </h1>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-white/85">
              Share your stream, marks, and fee comfort in 2 quick steps. Our
              counsellor will respond {SITE.callbackPromise} with a tailored
              college shortlist.
            </p>
          </div>
        </Container>
      </section>

      {/* Main 2-Step Brief Form + Talk Alternative */}
      <Section tone="paper" id="counselling-form">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Card className="border-t-4 border-t-[#0f5c56]" padding="p-6 sm:p-9">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <CheckCircleIcon size={44} className="mx-auto text-[#166534]" />
                  <h2 className="font-[var(--font-display)] text-[26px] font-semibold text-[#162120]">
                    Counselling request received.
                  </h2>
                  <p className="mx-auto max-w-[460px] text-[15px] text-[#4b5856]">
                    Thank you, <strong>{formData.name}</strong>. An admission
                    counsellor will call <strong>{formData.phone}</strong>{" "}
                    {SITE.callbackPromise}.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Button href="/colleges" variant="primary" size="md">
                      Browse Colleges
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() => {
                        setSubmitted(false);
                        setStep(1);
                      }}
                    >
                      Submit Another Brief
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Step Header */}
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#e3ddd1] pb-4">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">
                        Step {step} of 2
                      </p>
                      <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                        {step === 1
                          ? "Tell us who is applying."
                          : "Add course, budget, and exam details."}
                      </h2>
                    </div>
                    <div className="flex gap-1.5" aria-hidden="true">
                      <span className="h-2 w-10 rounded-full bg-[#0f5c56]" />
                      <span
                        className={`h-2 w-10 rounded-full transition-colors ${
                          step === 2 ? "bg-[#0f5c56]" : "bg-[#e3ddd1]"
                        }`}
                      />
                    </div>
                  </div>

                  {errors.form && (
                    <div
                      role="alert"
                      className="mb-5 rounded-lg border border-[#fecaca] bg-[#fee2e2] px-4 py-3 text-[13.5px] font-medium text-[#b91c1c]"
                    >
                      {errors.form}
                    </div>
                  )}

                  {step === 1 ? (
                    <form onSubmit={handleNextStep} noValidate className="space-y-5">
                      <div>
                        <FieldLabel required>I am a</FieldLabel>
                        <div className="flex flex-wrap gap-2.5">
                          {["Student", "Parent"].map((role) => (
                            <Chip
                              key={role}
                              active={formData.role === role}
                              onClick={() => setFormData({ ...formData, role })}
                            >
                              I am a {role}
                            </Chip>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="c-name" required>
                            Full Name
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
                            10-Digit Mobile Number
                          </FieldLabel>
                          <Input
                            id="c-phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            maxLength={10}
                            placeholder="e.g. 9876543210"
                            value={formData.phone}
                            hasError={Boolean(errors.phone)}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                              });
                              if (errors.phone) setErrors({ ...errors, phone: "" });
                            }}
                          />
                          <FieldError>{errors.phone}</FieldError>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <span className="text-[12.5px] text-[#62706e]">
                          Next: stream, state, budget &amp; marks (optional)
                        </span>
                        <Button type="submit" variant="primary" size="lg">
                          Continue to Step 2
                          <ArrowRightIcon size={15} />
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="c-stream">Target Stream</FieldLabel>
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
                          <FieldLabel htmlFor="c-state">Preferred State</FieldLabel>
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
                          <FieldLabel htmlFor="c-budget">Annual Fee Budget</FieldLabel>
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
                          <FieldLabel htmlFor="c-exam">Entrance Exam Appeared</FieldLabel>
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
                          12th Percentage / Exam Score or Rank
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

                      <div className="border-t border-[#e3ddd1] pt-3">
                        <button
                          type="button"
                          onClick={() => setShowOptional((v) => !v)}
                          className="text-[13.5px] font-semibold text-[#0f5c56] hover:underline cursor-pointer"
                        >
                          {showOptional
                            ? "− Hide additional details"
                            : "+ Add more details (target cities or questions)"}
                        </button>

                        {showOptional && (
                          <div className="mt-4 space-y-4">
                            <div>
                              <FieldLabel htmlFor="c-city">
                                Preferred Cities or Specific Colleges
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
                              <FieldLabel htmlFor="c-notes">
                                Any Specific Questions?
                              </FieldLabel>
                              <Textarea
                                id="c-notes"
                                rows={3}
                                placeholder="Ask about BSCC eligibility, hostel availability, or scholarship cutoffs..."
                                value={formData.notes}
                                onChange={(e) =>
                                  setFormData({ ...formData, notes: e.target.value })
                                }
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <Button
                          type="button"
                          variant="subtle"
                          size="md"
                          onClick={() => setStep(1)}
                        >
                          <ChevronLeftIcon size={15} />
                          Back to Step 1
                        </Button>
                        <Button type="submit" disabled={loading} variant="primary" size="lg">
                          {loading ? "Submitting Brief..." : "Submit Counselling Request"}
                          {!loading && <ArrowRightIcon size={15} />}
                        </Button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </Card>
          </div>

          {/* Alternative Call / WhatsApp Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <Card tone="ice" className="space-y-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">
                Prefer to talk?
              </p>
              <h3 className="font-[var(--font-display)] text-[22px] font-semibold text-[#082e2b]">
                Speak with a counsellor directly.
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#4b5856]">
                Available Monday to Saturday, 10:00 AM – 7:00 PM IST. No charges
                and no obligation.
              </p>
              <div className="space-y-2.5 pt-1">
                <Button href={SITE.phoneHref} variant="primary" size="md" fullWidth>
                  <PhoneIcon size={15} />
                  Call {SITE.phone}
                </Button>
                <a
                  href={`${SITE.whatsapp}?text=${encodeURIComponent(
                    "Hello, I would like free admission counselling."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#16a34a] px-5 text-[14px] font-medium text-white hover:bg-[#15803d] transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  Message on WhatsApp
                </a>
              </div>
            </Card>

            <Card tone="white">
              <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#162120]">
                Useful before your call
              </h3>
              <ul className="mt-3 space-y-2 text-[13.5px]">
                <li>
                  <Link href="/compare" className="font-medium text-[#0f5c56] hover:underline">
                    Compare colleges side by side →
                  </Link>
                </li>
                <li>
                  <Link href="/bihar-credit-card" className="font-medium text-[#0f5c56] hover:underline">
                    Check Bihar Student Credit Card list →
                  </Link>
                </li>
                <li>
                  <Link href="/courses-after-12th" className="font-medium text-[#0f5c56] hover:underline">
                    Explore courses after 12th →
                  </Link>
                </li>
              </ul>
            </Card>
          </aside>
        </div>
      </Section>

      {/* What We Cover */}
      <Section tone="white" border>
        <SectionHeading
          eyebrow="How We Help"
          title="Four areas our counselling desk covers."
          align="left"
          className="mb-8"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.Icon;
            return (
              <Card key={item.num} tone="paper" className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e4f2ef] text-[#0f5c56]">
                    <Icon size={19} />
                  </span>
                  <span className="font-[var(--font-mono)] text-[12px] font-semibold text-[#62706e]">
                    {item.num}
                  </span>
                </div>
                <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#162120]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#4b5856]">
                  {item.desc}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Counselling FAQs */}
      <Section tone="paper">
        <div className="max-w-[820px] mx-auto">
          <SectionHeading
            eyebrow="Questions"
            title="Counselling FAQ."
            align="left"
            className="mb-6"
          />
          <Accordion items={FAQS} defaultOpenIndex={0} />
        </div>
      </Section>
    </div>
  );
}
