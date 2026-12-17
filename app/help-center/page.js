"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import {
  Container,
  Card,
  Badge,
  Chip,
  Button,
  Input,
  Select,
  FieldLabel,
  CollegeGridSkeleton,
} from "../components/ui";
import {
  SparkIcon,
  MapPinIcon,
  BuildingIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  SendIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  BarChartIcon,
  PhoneIcon,
} from "../components/ui/Icons";

const EXAMS = [
  "12th Board Merit",
  "JEE Main",
  "NEET UG",
  "CUET UG",
  "CAT / MAT / CMAT",
  "CLAT",
  "BITSAT",
];

const BUDGETS = [
  "Any Budget",
  "Under ₹50,000 / year",
  "Under ₹1,00,000 / year",
  "₹1,00,000 – ₹2,50,000 / year",
  "₹2,50,000 – ₹5,00,000 / year",
];

export default function HelpCenterPage() {
  const [states, setStates] = useState([]);
  const [stats, setStats] = useState({ totalColleges: 58425, totalBscc: 4238, totalStates: 36 });

  const [profile, setProfile] = useState({
    stream: "Engineering",
    state: "",
    city: "",
    marks: "",
    exam: "12th Board Merit",
    collegeType: "Any",
    budget: "Any Budget",
    bsccOnly: false,
    naacOnly: false,
  });

  const [loading, setLoading] = useState(true);
  const [recommendation, setRecommendation] = useState(null);
  const [expandedSlug, setExpandedSlug] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Inline follow-up AI chat
  const [chatInput, setChatInput] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const [chatLog, setChatLog] = useState([]);

  // Save shortlist callback form
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadBusy, setLeadBusy] = useState(false);
  const [leadDone, setLeadDone] = useState(false);
  const [leadErr, setLeadErr] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/ai-advisor")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.stats) {
          setStats({
            totalColleges: data.stats.totalColleges || 58425,
            totalBscc: data.stats.totalBscc || 4238,
            totalStates: data.stats.totalStates || 36,
          });
          setStates(data.stats.states || []);
        }
      })
      .catch(() => {});

    fetch("/api/ai-advisor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "profile",
        profile: { stream: "Engineering", state: "Bihar", bsccOnly: true },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.ok) {
          setRecommendation(data);
          setExpandedSlug(data.colleges?.[0]?.slug || null);
        }
      })
      .catch(() => {
        if (active) setErrorMsg("Unable to fetch initial suggestions.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function fetchSuggestions(overrideProfile) {
    const active = overrideProfile || profile;
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/ai-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "profile",
          profile: active,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        setRecommendation(data);
        setExpandedSlug(data.colleges?.[0]?.slug || null);
      } else {
        setErrorMsg(data?.error || "Unable to fetch suggestions right now.");
      }
    } catch {
      setErrorMsg("Network error while fetching college suggestions.");
    } finally {
      setLoading(false);
    }
  }

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    fetchSuggestions(profile);
  };

  const handleChatAsk = async (e) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q || chatBusy) return;

    setChatLog((prev) => [...prev, { role: "user", text: q }]);
    setChatInput("");
    setChatBusy(true);

    try {
      const res = await fetch("/api/ai-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          message: q,
          profile,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setChatLog((prev) => [
          ...prev,
          {
            role: "assistant",
            text: data.reply,
            colleges: data.colleges || [],
          },
        ]);
      }
    } catch {
      setChatLog((prev) => [
        ...prev,
        { role: "assistant", text: "Could not reach the local advisor. Please try again." },
      ]);
    } finally {
      setChatBusy(false);
    }
  };

  const handleAddToCompare = (college) => {
    try {
      const saved = JSON.parse(localStorage.getItem("compareColleges") || "[]");
      const list = Array.isArray(saved) ? saved : [];
      if (!list.some((c) => c.slug === college.slug)) {
        const next = [
          ...list.slice(-2),
          {
            id: college.id,
            slug: college.slug,
            name: college.name,
            state: college.state,
            city: college.city,
            stream: college.stream,
            type: college.type,
            fees_ug_inr: college.fees_ug_inr || null,
          },
        ];
        localStorage.setItem("compareColleges", JSON.stringify(next));
      }
    } catch {
      // ignore storage errors
    }
  };

  const handleLeadSave = async (e) => {
    e.preventDefault();
    setLeadErr("");
    const cleanName = leadName.trim();
    if (cleanName.length < 3 || cleanName.length > 50 || !/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      setLeadErr("Enter a valid full name (3–50 letters).");
      return;
    }
    if (!/^\d{10}$/.test(leadPhone)) {
      setLeadErr("Enter a valid 10-digit mobile number.");
      return;
    }
    setLeadBusy(true);

    const shortlistedNames = (recommendation?.colleges || [])
      .slice(0, 3)
      .map((c) => c.name)
      .join(", ");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: leadPhone,
          stream: profile.stream || "General",
          message: `Help Center AI Shortlist | Marks: ${profile.marks || "N/A"} | State: ${
            profile.state || "Any"
          } | BSCC: ${profile.bsccOnly ? "Yes" : "No"} | Top Picks: ${shortlistedNames || "N/A"}`,
        }),
      });
      if (res.ok) {
        setLeadDone(true);
      } else {
        setLeadErr("Could not submit right now. Please try again.");
      }
    } catch {
      setLeadErr("Network error. Please try again.");
    } finally {
      setLeadBusy(false);
    }
  };

  return (
    <div className="bg-[#faf7f2]">
      {/* Hero Banner */}
      <section className="teal-band-bg py-12 sm:py-16 text-white">
        <Container>
          <div className="max-w-[780px] space-y-4">
            <Badge tone="marigold">
              <SparkIcon size={13} />
              Free AI Help Center · Zero API Key Required
            </Badge>
            <h1 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.1]">
              Fill your details. Get matched college suggestions instantly.
            </h1>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-white/85">
              Our offline AI advisor searches all{" "}
              <strong>{stats.totalColleges.toLocaleString()}+</strong> colleges and{" "}
              <strong>{stats.totalBscc.toLocaleString()}</strong> Bihar Student
              Credit Card institutions across{" "}
              <strong>{stats.totalStates}</strong> states &amp; UTs—giving real
              codes, NAAC grades, university details, and course previews.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Split: Profile Intake + Live Recommendations */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Form */}
            <div className="lg:col-span-5 lg:sticky lg:top-[84px] space-y-6">
              <Card className="border-t-4 border-t-[#0f5c56]">
                <form onSubmit={handleProfileSubmit} className="space-y-5">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">
                      Student Details
                    </p>
                    <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                      Tell us what you are looking for.
                    </h2>
                  </div>

                  <div>
                    <FieldLabel required>Preferred Stream</FieldLabel>
                    <div className="flex flex-wrap gap-2">
                      {STREAMS.map((st) => (
                        <Chip
                          key={st.key}
                          active={profile.stream === st.name}
                          onClick={() =>
                            setProfile((prev) => ({ ...prev, stream: st.name }))
                          }
                        >
                          {st.name}
                        </Chip>
                      ))}
                      <Chip
                        active={profile.stream === ""}
                        onClick={() => setProfile((prev) => ({ ...prev, stream: "" }))}
                      >
                        Any Stream
                      </Chip>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="hc-state">Preferred State</FieldLabel>
                      <Select
                        id="hc-state"
                        value={profile.state}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, state: e.target.value }))
                        }
                      >
                        <option value="">All India ({states.length || 36} states)</option>
                        {states.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div>
                      <FieldLabel htmlFor="hc-city">City / District (Optional)</FieldLabel>
                      <Input
                        id="hc-city"
                        type="text"
                        placeholder="e.g. Patna, Delhi, Pune"
                        value={profile.city}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, city: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="hc-marks">12th Marks (%) / Score</FieldLabel>
                      <Input
                        id="hc-marks"
                        type="text"
                        placeholder="e.g. 78%"
                        value={profile.marks}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, marks: e.target.value }))
                        }
                      />
                    </div>

                    <div>
                      <FieldLabel htmlFor="hc-exam">Entrance Exam</FieldLabel>
                      <Select
                        id="hc-exam"
                        value={profile.exam}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, exam: e.target.value }))
                        }
                      >
                        {EXAMS.map((ex) => (
                          <option key={ex} value={ex}>
                            {ex}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="hc-type">College Ownership</FieldLabel>
                      <Select
                        id="hc-type"
                        value={profile.collegeType}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, collegeType: e.target.value }))
                        }
                      >
                        <option value="Any">Government &amp; Private</option>
                        <option value="Government">Government Only</option>
                        <option value="Private">Private Only</option>
                      </Select>
                    </div>

                    <div>
                      <FieldLabel htmlFor="hc-budget">Annual Fee Budget</FieldLabel>
                      <Select
                        id="hc-budget"
                        value={profile.budget}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, budget: e.target.value }))
                        }
                      >
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-[#e3ddd1] bg-[#faf7f2] p-3.5 text-[13.5px]">
                    <label className="flex items-center gap-2.5 cursor-pointer font-medium text-[#162120]">
                      <input
                        type="checkbox"
                        checked={profile.bsccOnly}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, bsccOnly: e.target.checked }))
                        }
                        className="h-4 w-4 accent-[#0f5c56]"
                      />
                      <span>Bihar Student Credit Card (BSCC ₹4L) eligible only</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer text-[#4b5856]">
                      <input
                        type="checkbox"
                        checked={profile.naacOnly}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, naacOnly: e.target.checked }))
                        }
                        className="h-4 w-4 accent-[#0f5c56]"
                      />
                      <span>Prioritize NAAC accredited institutions</span>
                    </label>
                  </div>

                  <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
                    <SparkIcon size={16} />
                    {loading ? "Matching Colleges..." : "Suggest Matching Colleges"}
                    {!loading && <ArrowRightIcon size={15} />}
                  </Button>
                </form>
              </Card>

              {/* Save Shortlist & Request Callback */}
              <Card tone="ice">
                <h3 className="font-[var(--font-display)] text-[19px] font-semibold text-[#082e2b]">
                  Want a counsellor to verify fees &amp; cutoffs for these colleges?
                </h3>
                {leadDone ? (
                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#bbf7d0] bg-[#dcfce7] p-3 text-[13.5px] font-medium text-[#166534]">
                    <CheckCircleIcon size={17} />
                    <span>Saved! We will call you {SITE.callbackPromise}.</span>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSave} className="mt-3 space-y-2.5">
                    <Input
                      type="text"
                      placeholder="Your full name *"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                    />
                    <Input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10-digit mobile number *"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value.replace(/\D/g, ""))}
                    />
                    {leadErr && (
                      <p className="text-[12.5px] font-medium text-[#b91c1c]">{leadErr}</p>
                    )}
                    <Button type="submit" disabled={leadBusy} variant="primary" size="md" fullWidth>
                      <PhoneIcon size={14} />
                      {leadBusy ? "Saving..." : "Request Free Counsellor Callback"}
                    </Button>
                  </form>
                )}
              </Card>
            </div>

            {/* Right Column: AI Results + Expandable College Details + Interactive Follow-up */}
            <div className="lg:col-span-7 space-y-6">
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#fecaca] bg-[#fee2e2] p-4 text-[14px] text-[#b91c1c]"
                >
                  {errorMsg}
                </div>
              )}

              {loading ? (
                <CollegeGridSkeleton count={6} />
              ) : (
                recommendation && (
                  <>
                    {/* AI Advisor Assessment Card */}
                    <Card tone="white" className="border-l-4 border-l-[#d97706]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge tone="teal">
                          <SparkIcon size={12} />
                          AI Advisor Assessment
                        </Badge>
                        <span className="text-[13px] font-semibold text-[#0f5c56]">
                          {recommendation.totalMatched.toLocaleString()} matching institutions
                        </span>
                      </div>
                      <p className="mt-3 text-[15px] leading-[1.65] text-[#162120]">
                        {recommendation.summary}
                      </p>
                      {Array.isArray(recommendation.nextSteps) && (
                        <ul className="mt-4 space-y-1.5 border-t border-[#e3ddd1] pt-3.5 text-[13px] text-[#4b5856]">
                          {recommendation.nextSteps.map((step) => (
                            <li key={step} className="flex items-start gap-2">
                              <CheckCircleIcon
                                size={14}
                                className="mt-0.5 shrink-0 text-[#0f5c56]"
                              />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </Card>

                    {/* Suggested Colleges With Full Inline Details */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                          Recommended Colleges ({recommendation.colleges.length})
                        </h2>
                        <Link
                          href="/compare"
                          className="text-[13px] font-semibold text-[#0f5c56] hover:underline"
                        >
                          Open Compare Matrix →
                        </Link>
                      </div>

                      {recommendation.colleges.map((college, idx) => {
                        const isExpanded = expandedSlug === college.slug;
                        return (
                          <Card key={college.id || college.slug} className="space-y-4">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-[var(--font-mono)] text-[12px] font-semibold text-[#62706e]">
                                    #{idx + 1}
                                  </span>
                                  <Badge
                                    tone={
                                      college.type?.toLowerCase().includes("gov")
                                        ? "success"
                                        : "teal"
                                    }
                                  >
                                    <BuildingIcon size={12} />
                                    {college.type}
                                  </Badge>
                                  {college.bsccEligible && (
                                    <Badge tone="marigold">BSCC Eligible</Badge>
                                  )}
                                  {college.naacGrade && (
                                    <Badge tone="teal">NAAC {college.naacGrade}</Badge>
                                  )}
                                </div>

                                <h3 className="font-[var(--font-display)] text-[20px] font-semibold leading-[1.25] text-[#162120]">
                                  {college.name}
                                </h3>

                                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-[#4b5856]">
                                  <span className="inline-flex items-center gap-1.5">
                                    <MapPinIcon size={14} className="text-[#0f5c56]" />
                                    {college.city ? `${college.city}, ` : ""}
                                    {college.state}
                                  </span>
                                  <span>Stream: {college.stream}</span>
                                  {college.fees_ug_inr && (
                                    <span className="font-semibold text-[#0f5c56]">
                                      ₹{college.fees_ug_inr.toLocaleString()}/yr
                                    </span>
                                  )}
                                </p>
                              </div>

                              <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                                <Button
                                  variant="subtle"
                                  size="sm"
                                  onClick={() =>
                                    setExpandedSlug(isExpanded ? null : college.slug)
                                  }
                                >
                                  {isExpanded ? "Hide Details" : "College Details"}
                                  <ChevronDownIcon
                                    size={14}
                                    className={`transition-transform ${
                                      isExpanded ? "rotate-180" : ""
                                    }`}
                                  />
                                </Button>
                                <Button href={college.detailUrl} variant="primary" size="sm">
                                  Full Page <ArrowRightIcon size={13} />
                                </Button>
                              </div>
                            </div>

                            {college.matchReasons?.length > 0 && (
                              <div className="flex flex-wrap gap-2 text-[12px]">
                                {college.matchReasons.map((r) => (
                                  <span
                                    key={r}
                                    className="rounded-md bg-[#faf7f2] border border-[#e3ddd1] px-2.5 py-1 text-[#4b5856]"
                                  >
                                    ✓ {r}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Expanded Complete College Details */}
                            {isExpanded && (
                              <div className="rounded-xl border border-[#e3ddd1] bg-[#faf7f2] p-4 space-y-4 text-[13.5px]">
                                {college.about && (
                                  <p className="leading-[1.6] text-[#4b5856]">{college.about}</p>
                                )}

                                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                  {college.aisheCode && (
                                    <div>
                                      <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                                        AISHE Code
                                      </dt>
                                      <dd className="font-medium text-[#162120]">
                                        {college.aisheCode}
                                      </dd>
                                    </div>
                                  )}
                                  {college.bsccCode && (
                                    <div>
                                      <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                                        BSCC Code
                                      </dt>
                                      <dd className="font-medium text-[#162120]">
                                        {college.bsccCode}
                                      </dd>
                                    </div>
                                  )}
                                  {college.affiliatingUniversity && (
                                    <div className="sm:col-span-2">
                                      <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                                        Affiliating University
                                      </dt>
                                      <dd className="font-medium text-[#162120]">
                                        {college.affiliatingUniversity}
                                      </dd>
                                    </div>
                                  )}
                                  {college.establishedYear && (
                                    <div>
                                      <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                                        Established
                                      </dt>
                                      <dd className="font-medium text-[#162120]">
                                        {college.establishedYear}
                                      </dd>
                                    </div>
                                  )}
                                  {college.pincode && (
                                    <div>
                                      <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                                        Pincode
                                      </dt>
                                      <dd className="font-medium text-[#162120]">
                                        {college.pincode}
                                      </dd>
                                    </div>
                                  )}
                                  {college.email && (
                                    <div className="sm:col-span-2">
                                      <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                                        Email
                                      </dt>
                                      <dd className="font-medium text-[#162120] break-all">
                                        {college.email}
                                      </dd>
                                    </div>
                                  )}
                                </dl>

                                {college.courses?.length > 0 && (
                                  <div>
                                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                                      Listed Programs
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                      {college.courses.map((c, cIdx) => (
                                        <span
                                          key={cIdx}
                                          className="rounded-md bg-white border border-[#e3ddd1] px-2.5 py-1 text-[12px] text-[#162120]"
                                        >
                                          {c.name}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                  <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => handleAddToCompare(college)}
                                  >
                                    <BarChartIcon size={13} />
                                    Add to Compare
                                  </Button>
                                  {college.website && (
                                    <a
                                      href={college.website}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0f5c56] hover:underline"
                                    >
                                      Official Website <ExternalLinkIcon size={13} />
                                    </a>
                                  )}
                                </div>
                              </div>
                            )}
                          </Card>
                        );
                      })}
                    </div>
                  </>
                )
              )}

              {/* Conversational Follow-up Advisor inside Help Center */}
              <Card className="border-t-4 border-t-[#d97706]">
                <h2 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">
                  Ask the AI Advisor a follow-up question
                </h2>
                <p className="mt-1 text-[13.5px] text-[#4b5856]">
                  Try: &ldquo;Show govt medical colleges in Maharashtra&rdquo;, &ldquo;BCA colleges in Patna under BSCC&rdquo;, or &ldquo;What documents are required for Bihar Credit Card?&rdquo;
                </p>

                {chatLog.length > 0 && (
                  <div className="mt-4 max-h-[340px] overflow-y-auto space-y-3 rounded-xl border border-[#e3ddd1] bg-[#faf7f2] p-4">
                    {chatLog.map((entry, idx) => (
                      <div key={idx} className="space-y-2">
                        <div
                          className={`flex ${
                            entry.role === "user" ? "justify-end" : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[13.5px] leading-[1.55] whitespace-pre-line ${
                              entry.role === "user"
                                ? "bg-[#0f5c56] text-white"
                                : "border border-[#e3ddd1] bg-white text-[#162120]"
                            }`}
                          >
                            {entry.text}
                          </div>
                        </div>

                        {Array.isArray(entry.colleges) && entry.colleges.length > 0 && (
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pl-1">
                            {entry.colleges.map((c) => (
                              <Link
                                key={c.slug}
                                href={c.detailUrl}
                                className="rounded-lg border border-[#b7ddd6] bg-white p-3 hover:border-[#0f5c56] transition-colors"
                              >
                                <p className="font-semibold text-[13px] text-[#162120] line-clamp-1">
                                  {c.name}
                                </p>
                                <p className="mt-0.5 text-[12px] text-[#4b5856]">
                                  {c.city ? `${c.city}, ` : ""}
                                  {c.state} · {c.type}
                                  {c.bsccEligible ? " · BSCC" : ""}
                                </p>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleChatAsk} className="mt-4 flex gap-2">
                  <Input
                    type="text"
                    placeholder="Ask about colleges by city, marks, or BSCC..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                  />
                  <Button type="submit" disabled={chatBusy} variant="primary" size="md">
                    <SendIcon size={15} />
                    {chatBusy ? "Thinking..." : "Ask"}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
