"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Container, Card, Badge, Button, Input, Select } from "../components/ui";
import {
  ChevronLeftIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  PhoneIcon,
  SearchIcon,
} from "../components/ui/Icons";

export default function BiharCreditCardPage() {
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(true);
  const [showColleges, setShowColleges] = useState(true);
  const [types, setTypes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    fetch("/api/bihar-eligible-colleges")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setColleges(data);
          const uniqueTypes = [...new Set(data.map((c) => c["Institute Type"]).filter(Boolean))].sort();
          setTypes(uniqueTypes);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const stateCounts = useMemo(() => {
    const counts = new Map();
    for (const c of colleges) {
      if (!c.State) continue;
      counts.set(c.State, (counts.get(c.State) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [colleges]);

  const topStates = useMemo(
    () => [...stateCounts].sort((a, b) => b[1] - a[1]).slice(0, 8),
    [stateCounts]
  );

  const districts = useMemo(() => {
    const base = selectedState
      ? colleges.filter((c) => c.State === selectedState)
      : colleges;
    return [
      ...new Set(
        base
          .map((c) => c["District Name"])
          .filter((d) => d && d !== "—")
      ),
    ].sort();
  }, [colleges, selectedState]);

  const filteredColleges = useMemo(() => {
    let filtered = colleges;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c["College Name"]?.toLowerCase().includes(q) ||
          c["District Name"]?.toLowerCase().includes(q) ||
          c.University?.toLowerCase().includes(q) ||
          String(c.collegeCode || "").toLowerCase().includes(q) ||
          String(c.Pincode || "").toLowerCase().includes(q)
      );
    }
    if (selectedState) {
      filtered = filtered.filter((c) => c.State === selectedState);
    }
    if (selectedDistrict) {
      filtered = filtered.filter((c) => c["District Name"] === selectedDistrict);
    }
    if (selectedType) {
      filtered = filtered.filter((c) => c["Institute Type"] === selectedType);
    }
    return filtered;
  }, [searchTerm, selectedState, selectedDistrict, selectedType, colleges]);

  const totalPages = Math.max(1, Math.ceil(filteredColleges.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedColleges = filteredColleges.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedState("");
    setSelectedDistrict("");
    setSelectedType("");
    setCurrentPage(1);
  };

  return (
    <div className="bg-[#faf7f2]">
      <section className="teal-band-bg pt-14 pb-16 sm:pt-18 sm:pb-20 text-center text-white">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#fcd34d]">
            Financial Aid Directory
          </p>
          <h1 className="mx-auto mt-3 max-w-[780px] font-[var(--font-display)] text-[clamp(2.1rem,4.2vw,3.3rem)] font-semibold leading-[1.08]">
            Bihar Student Credit Card Scheme.
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] sm:text-[17px] text-white/90">
            Up to ₹4 Lakh education loan support with government-subsidized
            interest, eligibility breakdown, and verified college directory.
          </p>
        </Container>
      </section>

      <Container className="-mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-[#e3ddd1] bg-white shadow-[0_8px_24px_rgba(8,46,43,0.06)] divide-y lg:divide-y-0 lg:divide-x divide-[#e3ddd1]">
          {[
            { val: "₹4 Lakh", label: "Maximum Loan Amount" },
            { val: "0%", label: "Subsidized Interest Rate" },
            { val: "₹0", label: "Collateral / Processing Fee" },
            { val: `${colleges.length || "—"}`, label: "Eligible Colleges Listed" },
          ].map((s, i) => (
            <div key={s.label} className={`p-5 sm:p-6 ${i % 2 === 1 ? "border-l border-[#e3ddd1] lg:border-l" : ""}`}>
              <p className="font-[var(--font-display)] text-[26px] font-semibold text-[#0f5c56]">
                {s.val}
              </p>
              <p className="mt-1 text-[12.5px] text-[#4b5856]">{s.label}</p>
            </div>
          ))}
        </div>
      </Container>

      <section className="py-12 sm:py-16">
        <Container className="space-y-6">
          <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">01 · Overview</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Scheme Overview</h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#4b5856]">
                {[
                  "Loan Amount: Up to ₹4 lakhs",
                  "Interest Rate: 0% (Government subsidized)",
                  "No Collateral Required",
                  "No Processing Fee",
                  "Repayment after course completion + 1 year",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircleIcon size={16} className="mt-0.5 shrink-0 text-[#0f5c56]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card tone="ice">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0b4641]">02 · Calculation</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#082e2b]">How 0% Interest Works</h2>
              <p className="mt-3 text-[14px] text-[#082e2b]">
                <strong>Example:</strong> You take ₹3,00,000 loan for 4-year B.Tech
              </p>
              <ul className="mt-3 space-y-2 text-[14px] text-[#4b5856]">
                <li>• You repay only ₹3,00,000 (No interest)</li>
                <li>• Government pays interest to the bank</li>
                <li>• No EMI during course + 1 year after completion</li>
                <li>• After moratorium, repay in 7 years (approx ₹3,571/month)</li>
              </ul>
            </Card>

            <Card>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">03 · Eligibility</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Category-wise Eligibility</h2>
              <div className="mt-4 divide-y divide-[#e3ddd1] text-[14px] text-[#162120]">
                <p className="py-2"><strong>General:</strong> 50% marks, No income limit, Age 18–25</p>
                <p className="py-2"><strong>OBC:</strong> 45% marks, Income less than ₹3 lakhs, Age 18–25</p>
                <p className="py-2"><strong>SC/ST:</strong> 40% marks, Income less than ₹3 lakhs, Age 18–25</p>
                <p className="py-2"><strong>EWS:</strong> 50% marks, Income less than ₹3 lakhs, Age 18–25</p>
                <p className="py-2"><strong>Girls:</strong> 5% relaxation in marks, Age 18–25</p>
              </div>
            </Card>

            <Card tone="subtle">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">04 · Breakdown</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">How Academic Fee Is Calculated</h2>
              <p className="mt-3 text-[14px] text-[#162120]">
                <strong>Example:</strong> College academic fee = ₹3,00,000 per year
              </p>
              <ul className="mt-3 space-y-2 text-[14px] text-[#4b5856]">
                <li>• Academic Fee: ₹3,00,000 (paid directly to college)</li>
                <li>• Laptop / Books: Up to ₹50,000</li>
                <li>• Hostel / Mess: Up to ₹60,000</li>
                <li>• Travel / Other: Up to ₹30,000</li>
                <li className="font-semibold text-[#162120]">Total Eligible: ₹4,40,000 → Capped at ₹4,00,000</li>
              </ul>
            </Card>

            <Card>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">05 · Checklist</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Documents Required</h2>
              <div className="mt-4 space-y-2 text-[14px] text-[#4b5856]">
                <p><strong>Common for All:</strong> Bihar Domicile, 10th &amp; 12th Marksheets, Admission Letter, Aadhar Card, Photos, Bank Passbook</p>
                <p><strong>General:</strong> Income Certificate (for EWS)</p>
                <p><strong>OBC:</strong> OBC Non-Creamy Layer Certificate</p>
                <p><strong>SC/ST:</strong> Caste Certificate</p>
                <p><strong>EWS:</strong> EWS Certificate, Income Certificate</p>
                <p><strong>Girls:</strong> Birth Certificate, Parent Consent Letter</p>
              </div>
            </Card>

            <Card>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">06 · Repayment &amp; Application</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">Repayment Terms &amp; Steps</h2>
              <p className="mt-3 text-[13.5px] text-[#4b5856]">
                4-year course + 1-year moratorium = 5-year EMI holiday. Repayment spans 7 years after holiday (~₹3,571/month on ₹3L).
              </p>
              <ol className="mt-4 list-decimal pl-5 space-y-1.5 text-[14px] text-[#162120]">
                <li>Visit the official MNSSBY portal (<a href="https://www.7nishchay-yuvaupmission.bihar.gov.in" target="_blank" rel="noopener noreferrer" className="text-[#0f5c56] underline">7nishchay-yuvaupmission.bihar.gov.in</a>)</li>
                <li>Register with mobile number and email</li>
                <li>Fill application form &amp; upload documents</li>
                <li>Submit, note application number &amp; track online</li>
              </ol>
            </Card>
          </div>

          {/* Section 8: Eligible Colleges List */}
          <Card className="border-t-4 border-t-[#0f5c56]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
                  07 · Verified Directory
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                  Eligible Colleges Across India ({filteredColleges.length})
                </h2>
              </div>
              <Button variant="primary" onClick={() => setShowColleges(!showColleges)}>
                {showColleges ? "Hide Colleges" : "Show Eligible Colleges"}
              </Button>
            </div>

            {showColleges && (
              <div className="mt-6 border-t border-[#e3ddd1] pt-6">
                {loading ? (
                  <p className="text-[14px] text-[#4b5856]">Loading colleges...</p>
                ) : (
                  <>
                    {stateCounts.length > 0 && (
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <span className="text-[12px] font-semibold text-[#62706e]">
                          State Filter:
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedState("");
                            setSelectedDistrict("");
                            setCurrentPage(1);
                          }}
                          className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                            selectedState === ""
                              ? "border-[#0f5c56] bg-[#0f5c56] text-white"
                              : "border-[#cbc3b3] bg-white text-[#162120] hover:border-[#0f5c56]"
                          }`}
                        >
                          All States ({colleges.length})
                        </button>
                        {topStates.map(([st, count]) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => {
                              setSelectedState(st);
                              setSelectedDistrict("");
                              setCurrentPage(1);
                            }}
                            className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                              selectedState === st
                                ? "border-[#0f5c56] bg-[#0f5c56] text-white"
                                : "border-[#cbc3b3] bg-white text-[#162120] hover:border-[#0f5c56]"
                            }`}
                          >
                            {st} ({count})
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-12">
                      <div className="relative md:col-span-4">
                        <SearchIcon
                          size={15}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#616161]"
                        />
                        <Input
                          type="text"
                          placeholder="Search college, district, pincode..."
                          value={searchTerm}
                          onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                          }}
                          className="pl-10"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <Select
                          aria-label="Filter by state"
                          value={selectedState}
                          onChange={(e) => {
                            setSelectedState(e.target.value);
                            setSelectedDistrict("");
                            setCurrentPage(1);
                          }}
                        >
                          <option value="">All States ({stateCounts.length})</option>
                          {stateCounts.map(([s, count]) => (
                            <option key={s} value={s}>
                              {s} ({count})
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div className="md:col-span-2">
                        <Select
                          aria-label="Filter by district"
                          value={selectedDistrict}
                          onChange={(e) => {
                            setSelectedDistrict(e.target.value);
                            setCurrentPage(1);
                          }}
                        >
                          <option value="">All Districts ({districts.length})</option>
                          {districts.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div className="md:col-span-2">
                        <Select
                          aria-label="Filter by institute type"
                          value={selectedType}
                          onChange={(e) => {
                            setSelectedType(e.target.value);
                            setCurrentPage(1);
                          }}
                        >
                          <option value="">All Types ({types.length})</option>
                          {types.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div className="md:col-span-1">
                        <Button variant="subtle" fullWidth onClick={clearFilters}>
                          Clear
                        </Button>
                      </div>
                    </div>

                    {filteredColleges.length === 0 ? (
                      <p className="py-8 text-center text-[14px] text-[#4b5856]">
                        No colleges found.
                      </p>
                    ) : (
                      <div className="divide-y divide-[#e3ddd1] rounded-xl overflow-hidden border border-[#e3ddd1]">
                        {paginatedColleges.map((college, idx) => (
                          <div
                            key={college.id}
                            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between bg-white hover:bg-[#faf7f2]"
                          >
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-[var(--font-mono)] text-[12px] text-[#62706e]">
                                {(safePage - 1) * itemsPerPage + idx + 1}.
                              </span>
                              <strong className="text-[14px] text-[#162120]">
                                {college["College Name"]}
                              </strong>
                              <span className="text-[12.5px] text-[#4b5856]">
                                ({[college["District Name"], college.State]
                                  .filter((v) => v && v !== "—")
                                  .join(", ") || "N/A"})
                              </span>
                              <Badge
                                tone={
                                  (college["Institute Type"] || college.college_type || "")
                                    .toLowerCase()
                                    .includes("gov")
                                    ? "success"
                                    : "marigold"
                                }
                              >
                                {college["Institute Type"] || college.college_type || "Private"}
                              </Badge>
                            </div>
                            <a
                              href={`/bihar-college/${college.slug}`}
                              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0f5c56] hover:underline shrink-0"
                            >
                              View Details <ArrowRightIcon size={13} />
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[12.5px] text-[#62706e]">
                        Showing {paginatedColleges.length} of {filteredColleges.length} colleges
                      </p>
                      {totalPages > 1 && (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            disabled={safePage === 1}
                          >
                            Previous
                          </Button>
                          <span className="px-3 text-[12.5px] font-semibold text-[#162120]">
                            Page {safePage} / {totalPages}
                          </span>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            disabled={safePage === totalPages}
                          >
                            Next
                          </Button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </Card>

          {/* Help Band */}
          <div className="rounded-xl teal-band-bg p-8 text-center text-white">
            <h2 className="font-[var(--font-display)] text-[24px] font-semibold">
              Need Help With Bihar Credit Card?
            </h2>
            <p className="mt-2 inline-flex items-center gap-2 text-[14px] text-white/90">
              <PhoneIcon size={15} className="text-[#fcd34d]" />
              Counselling Helpline: +91-8809976942 · Email: rgarnaveducons@gmail.com
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button href="/bihar-credit-card-eligible" variant="light">
                View Bihar Eligible Colleges
              </Button>
              <Button href="/counselling" variant="accent">
                Book Free Counselling
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
