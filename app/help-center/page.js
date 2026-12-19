"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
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
  const [stats, setStats] = useState({ totalColleges: null, totalBscc: null, totalStates: null });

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

  const [chatInput, setChatInput] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const [chatLog, setChatLog] = useState([]);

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
            totalColleges: data.stats.totalColleges ?? null,
            totalBscc: data.stats.totalBscc ?? null,
            totalStates: data.stats.totalStates ?? null,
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
        body: JSON.stringify({ mode: "profile", profile: active }),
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
        body: JSON.stringify({ mode: "chat", message: q, profile }),
      });
      const data = await res.json();
      if (res.ok) {
        setChatLog((prev) => [
          ...prev,
          { role: "assistant", text: data.reply, colleges: data.colleges || [] },
        ]);
      }
    } catch {
      setChatLog((prev) => [
        ...prev,
        { role: "assistant", text: "Could not reach the advisor. Please try again." },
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
      .map((c) => formatCollegeName(c.name).name)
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
    <div className="bg-white">
      <section className="bg-[#0f172a] py-12 md:py-16 text-white border-b border-white/10">
        <Container>
          <div className="max-w-[760px] space-y-4">
            <span className="eyebrow-dark">AI Help Center · Dataset Matcher</span>
            <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08] text-white">
              Match colleges to your{" "}
              <span className="headline-italic-dark">profile.</span>
            </h1>
            <p className="text-[15.5px] leading-[1.6] text-[#cbd5e1]">
              Search{" "}
              <span className="font-mono-num font-semibold text-white">
                {stats.totalColleges != null
                  ? stats.totalColleges.toLocaleString("en-IN")
                  : "indexed"}
              </span>{" "}
              institutions and{" "}
              <span className="font-mono-num font-semibold text-white">
                {stats.totalBscc != null
                  ? stats.totalBscc.toLocaleString("en-IN")
                  : "listed"}
              </span>{" "}
              BSCC records across{" "}
              <span className="font-mono-num font-semibold text-white">
                {stats.totalStates != null ? stats.totalStates : "Indian"}
              </span>{" "}
              states and UTs—returning real codes, NAAC tags, and affiliations.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#f8fafc] py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Intake Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-[84px] space-y-6">
              <div className="overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
                <div className="bg-[#0f172a] px-5 py-4 text-white">
                  <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#93c5fd]">
                    Student profile
                  </p>
                  <h2 className="mt-1 font-display text-[18px] font-bold text-white">
                    Filter matching colleges
                  </h2>
                </div>

                <form onSubmit={handleProfileSubmit} className="p-5 space-y-5">
                  <div>
                    <FieldLabel required>Preferred stream</FieldLabel>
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
                      <FieldLabel htmlFor="hc-state">Preferred state</FieldLabel>
                      <Select
                        id="hc-state"
                        value={profile.state}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, state: e.target.value }))
                        }
                      >
                        <option value="">
                          All India ({states.length || stats.totalStates || "—"})
                        </option>
                        {states.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div>
                      <FieldLabel htmlFor="hc-city">City / district</FieldLabel>
                      <Input
                        id="hc-city"
                        type="text"
                        placeholder="e.g. Patna, Delhi"
                        value={profile.city}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, city: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="hc-marks">12th marks (%)</FieldLabel>
                      <Input
                        id="hc-marks"
                        type="text"
                        placeholder="e.g. 78"
                        value={profile.marks}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, marks: e.target.value }))
                        }
                        className="font-mono-num"
                      />
                    </div>

                    <div>
                      <FieldLabel htmlFor="hc-exam">Entrance exam</FieldLabel>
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
                      <FieldLabel htmlFor="hc-type">Ownership</FieldLabel>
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
                      <FieldLabel htmlFor="hc-budget">Annual budget</FieldLabel>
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

                  <div className="space-y-2.5 rounded-[6px] border border-[#e2e8f0] bg-[#f8fafc] p-3.5 text-[13.5px]">
                    <label className="flex items-center gap-2.5 cursor-pointer font-medium text-[#0f172a]">
                      <input
                        type="checkbox"
                        checked={profile.bsccOnly}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, bsccOnly: e.target.checked }))
                        }
                        className="h-4 w-4 accent-[#1d4ed8]"
                      />
                      <span>BSCC eligible records only</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer text-[#475569]">
                      <input
                        type="checkbox"
                        checked={profile.naacOnly}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, naacOnly: e.target.checked }))
                        }
                        className="h-4 w-4 accent-[#1d4ed8]"
                      />
                      <span>Prioritize NAAC accredited records</span>
                    </label>
                  </div>

                  <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
                    <SparkIcon size={15} />
                    {loading ? "Matching..." : "Suggest matching colleges"}
                  </Button>
                </form>
              </div>

              {/* Save shortlist callback */}
              <Card tone="white">
                <h3 className="font-display text-[17px] font-bold text-[#0f172a]">
                  Save this shortlist for a counsellor call
                </h3>
                {leadDone ? (
                  <div className="mt-3 flex items-center gap-2 rounded-[6px] border border-[#bbf7d0] bg-[#f0fdf4] p-3 text-[13.5px] font-medium text-[#166534]">
                    <CheckCircleIcon size={16} />
                    <span>Saved. Callback {SITE.callbackPromise}.</span>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSave} className="mt-3.5 space-y-3">
                    <div>
                      <FieldLabel htmlFor="hc-lead-name" required>
                        Full name
                      </FieldLabel>
                      <Input
                        id="hc-lead-name"
                        type="text"
                        placeholder="Your full name"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="hc-lead-phone" required>
                        Mobile number
                      </FieldLabel>
                      <Input
                        id="hc-lead-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value.replace(/\D/g, ""))}
                        className="font-mono-num"
                      />
                    </div>
                    {leadErr && (
                      <p role="alert" className="text-[12.5px] font-medium text-[#b91c1c]">
                        {leadErr}
                      </p>
                    )}
                    <Button type="submit" disabled={leadBusy} variant="secondary" size="md" fullWidth>
                      <PhoneIcon size={14} />
                      {leadBusy ? "Saving..." : "Request callback"}
                    </Button>
                  </form>
                )}
              </Card>
            </div>

            {/* Right Results & Follow-up */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-[6px] border border-[#fecaca] bg-[#fef2f2] p-4 text-[14px] text-[#b91c1c]"
                >
                  {errorMsg}
                </div>
              )}

              {loading ? (
                <CollegeGridSkeleton count={6} />
              ) : (
                recommendation && (
                  <>
                    <Card tone="white" className="border-l-[3px] border-l-[#1d4ed8]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge tone="cobalt">Advisor summary</Badge>
                        <span className="font-mono-num text-[12.5px] font-semibold text-[#0f172a]">
                          {recommendation.totalMatched.toLocaleString("en-IN")} matches
                        </span>
                      </div>
                      <p className="mt-3 text-[14.5px] leading-[1.6] text-[#0f172a]">
                        {recommendation.summary}
                      </p>
                      {Array.isArray(recommendation.nextSteps) && (
                        <ul className="mt-4 space-y-1.5 border-t border-[#e2e8f0] pt-3.5 text-[13px] text-[#475569]">
                          {recommendation.nextSteps.map((step) => (
                            <li key={step} className="flex items-start gap-2">
                              <CheckCircleIcon
                                size={14}
                                className="mt-0.5 shrink-0 text-[#166534]"
                              />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </Card>

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-display text-[20px] font-bold text-[#0f172a]">
                          Matched institutions ({recommendation.colleges.length})
                        </h2>
                        <Link
                          href="/compare"
                          className="text-[13px] font-semibold text-[#1d4ed8] hover:underline"
                        >
                          Open compare table →
                        </Link>
                      </div>

                      {recommendation.colleges.map((college, idx) => {
                        const isExpanded = expandedSlug === college.slug;
                        const formatted = formatCollegeName(college.name);
                        const displayCode = resolveDisplayCode(
                          formatted.code,
                          college.bsccCode,
                          college.aisheCode
                        );
                        const isGov = String(college.type || "").toLowerCase().includes("gov");

                        return (
                          <Card key={college.id || college.slug} className="space-y-4 min-w-0">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="space-y-2 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono-num text-[11.5px] font-semibold text-[#475569]">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <Badge tone={isGov ? "success" : "neutral"}>
                                    {college.type}
                                  </Badge>
                                  {displayCode && (
                                    <span className="font-mono-num text-[11px] text-[#475569]">
                                      CODE: {displayCode}
                                    </span>
                                  )}
                                  {college.bsccEligible && (
                                    <Badge tone="amber">BSCC Eligible</Badge>
                                  )}
                                  {college.naacGrade && (
                                    <Badge tone="amber">
                                      {college.naacGrade === "NAAC"
                                        ? "NAAC Accredited"
                                        : `NAAC ${college.naacGrade}`}
                                    </Badge>
                                  )}
                                </div>

                                <h3
                                  title={formatted.name}
                                  className="font-display text-[18px] font-bold leading-[1.3] text-[#0f172a] break-words"
                                >
                                  {formatted.name}
                                </h3>

                                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#475569]">
                                  <span className="inline-flex items-center gap-1.5">
                                    <MapPinIcon size={13} />
                                    {[college.city, college.state].filter(Boolean).join(", ")}
                                  </span>
                                  <span>{college.stream}</span>
                                  {college.fees_ug_inr && (
                                    <span className="font-mono-num font-semibold text-[#0f172a]">
                                      ₹{college.fees_ug_inr.toLocaleString("en-IN")}/yr
                                    </span>
                                  )}
                                </p>
                              </div>

                              <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                                <Button
                                  variant="subtle"
                                  size="sm"
                                  aria-expanded={isExpanded}
                                  onClick={() =>
                                    setExpandedSlug(isExpanded ? null : college.slug)
                                  }
                                >
                                  {isExpanded ? "Hide details" : "Quick facts"}
                                  <ChevronDownIcon
                                    size={14}
                                    className={`transition-transform ${
                                      isExpanded ? "rotate-180" : ""
                                    }`}
                                  />
                                </Button>
                                <Button href={college.detailUrl} variant="primary" size="sm">
                                  Full page <ArrowRightIcon size={13} />
                                </Button>
                              </div>
                            </div>

                            {isExpanded && (
                              <div className="rounded-[6px] border border-[#e2e8f0] bg-[#f8fafc] p-4 space-y-4 text-[13.5px]">
                                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                  {college.affiliatingUniversity && (
                                    <div className="sm:col-span-2">
                                      <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475569]">
                                        Affiliating University
                                      </dt>
                                      <dd className="mt-0.5 font-medium text-[#0f172a]">
                                        {formatCollegeName(college.affiliatingUniversity).name}
                                      </dd>
                                    </div>
                                  )}
                                  {college.establishedYear && (
                                    <div>
                                      <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475569]">
                                        Established
                                      </dt>
                                      <dd className="mt-0.5 font-mono-num font-medium text-[#0f172a]">
                                        {college.establishedYear}
                                      </dd>
                                    </div>
                                  )}
                                  {college.pincode && (
                                    <div>
                                      <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475569]">
                                        Pincode
                                      </dt>
                                      <dd className="mt-0.5 font-mono-num font-medium text-[#0f172a]">
                                        {college.pincode}
                                      </dd>
                                    </div>
                                  )}
                                  {college.email && (
                                    <div className="sm:col-span-2">
                                      <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475569]">
                                        Email
                                      </dt>
                                      <dd className="mt-0.5 text-[#0f172a] break-all">
                                        {college.email}
                                      </dd>
                                    </div>
                                  )}
                                </dl>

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
                                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1d4ed8] hover:underline"
                                    >
                                      Official website <ExternalLinkIcon size={13} />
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

              {/* Follow-up Advisor Chat */}
              <Card tone="white">
                <h2 className="font-display text-[19px] font-bold text-[#0f172a]">
                  Ask a follow-up question
                </h2>
                <p className="mt-1 text-[13.5px] text-[#475569]">
                  Example: &ldquo;Govt medical colleges in Maharashtra&rdquo;,
                  &ldquo;BCA in Patna under BSCC&rdquo;, or &ldquo;BSCC document checklist&rdquo;.
                </p>

                {chatLog.length > 0 && (
                  <div className="mt-4 max-h-[340px] overflow-y-auto space-y-3 rounded-[6px] border border-[#e2e8f0] bg-[#f8fafc] p-4">
                    {chatLog.map((entry, idx) => (
                      <div key={idx} className="space-y-2">
                        <div
                          className={`flex ${
                            entry.role === "user" ? "justify-end" : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-[6px] px-3.5 py-2.5 text-[13.5px] leading-[1.55] whitespace-pre-line ${
                              entry.role === "user"
                                ? "bg-[#0f172a] text-white"
                                : "border border-[#e2e8f0] bg-white text-[#0f172a]"
                            }`}
                          >
                            {entry.text}
                          </div>
                        </div>

                        {Array.isArray(entry.colleges) && entry.colleges.length > 0 && (
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {entry.colleges.map((c) => {
                              const formatted = formatCollegeName(c.name);
                              return (
                                <Link
                                  key={c.slug}
                                  href={c.detailUrl}
                                  className="rounded-[6px] border border-[#cbd5e1] bg-white p-3 hover:border-[#0f172a] transition-colors min-w-0"
                                >
                                  <p
                                    title={formatted.name}
                                    className="font-semibold text-[13px] text-[#0f172a] line-clamp-1 break-words"
                                  >
                                    {formatted.name}
                                  </p>
                                  <p className="mt-0.5 text-[12px] text-[#475569] truncate">
                                    {[c.city, c.state].filter(Boolean).join(", ")} · {c.type}
                                    {c.bsccEligible ? " · BSCC" : ""}
                                  </p>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleChatAsk} className="mt-4 flex flex-col sm:flex-row gap-2">
                  <Input
                    type="text"
                    aria-label="Follow-up question"
                    placeholder="Ask by course, city, marks, or BSCC..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                  />
                  <Button type="submit" disabled={chatBusy} variant="primary" size="md" className="shrink-0">
                    <SendIcon size={14} />
                    {chatBusy ? "Searching..." : "Ask"}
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
