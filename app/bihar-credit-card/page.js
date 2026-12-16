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
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(true);
  const [showColleges, setShowColleges] = useState(true);
  const [states, setStates] = useState([]);
  const [types, setTypes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    fetch("/api/bihar-eligible-colleges")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setColleges(data);
          const uniqueStates = [...new Set(data.map((c) => c.State).filter(Boolean))].sort();
          setStates(uniqueStates);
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

  const filteredColleges = useMemo(() => {
    let filtered = colleges;
    if (searchTerm) {
      filtered = filtered.filter((c) =>
        c["College Name"]?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedState) {
      filtered = filtered.filter((c) => c.State === selectedState);
    }
    if (selectedType) {
      filtered = filtered.filter((c) => c["Institute Type"] === selectedType);
    }
    return filtered;
  }, [searchTerm, selectedState, selectedType, colleges]);

  const totalPages = Math.max(1, Math.ceil(filteredColleges.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedColleges = filteredColleges.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedState("");
    setSelectedType("");
    setCurrentPage(1);
  };

  return (
    <div className="bg-white">
      <section className="subpage-hero-teal pt-14 pb-16 sm:pt-20 sm:pb-24 text-center text-white">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/90">
            &lt; Financial Aid Directory &gt;
          </p>
          <h1 className="mx-auto mt-4 max-w-[780px] font-[var(--font-display)] text-[clamp(2.15rem,4.4vw,3.5rem)] font-medium leading-[1.08]">
            Bihar Student Credit Card Scheme
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] sm:text-[17px] text-white/90">
            Up to ₹4 Lakh education loan support with government-subsidized
            interest, eligibility breakdown, and verified college directory.
          </p>
        </Container>
      </section>

      <Container className="-mt-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#e4e4e4] bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#e4e4e4]">
          {[
            { val: "₹4 Lakh", label: "Maximum Loan Amount" },
            { val: "0%", label: "Subsidized Interest Rate" },
            { val: "₹0", label: "Collateral / Processing Fee" },
            { val: `${colleges.length || "—"}`, label: "Eligible Colleges Listed" },
          ].map((s, i) => (
            <div key={s.label} className={`p-5 sm:p-6 ${i % 2 === 1 ? "border-l border-[#e4e4e4] lg:border-l" : ""}`}>
              <p className="font-[var(--font-display)] text-[26px] font-semibold text-[#004ce5]">
                {s.val}
              </p>
              <p className="mt-1 text-[12px] text-[#52525c]">{s.label}</p>
            </div>
          ))}
        </div>
      </Container>

      <section className="py-12 sm:py-16">
        <Container className="space-y-6">
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">01 · Overview</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Scheme Overview</h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#3a3f4a]">
                {[
                  "Loan Amount: Up to ₹4 lakhs",
                  "Interest Rate: 0% (Government subsidized)",
                  "No Collateral Required",
                  "No Processing Fee",
                  "Repayment after course completion + 1 year",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircleIcon size={16} className="mt-0.5 shrink-0 text-[#004ce5]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card tone="ice">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#003092]">02 · Calculation</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">How 0% Interest Works</h2>
              <p className="mt-3 text-[14px] text-[#011845]">
                <strong>Example:</strong> You take ₹3,00,000 loan for 4-year B.Tech
              </p>
              <ul className="mt-3 space-y-2 text-[14px] text-[#1e3a5f]">
                <li>• You repay only ₹3,00,000 (No interest)</li>
                <li>• Government pays interest to the bank</li>
                <li>• No EMI during course + 1 year after completion</li>
                <li>• After moratorium, repay in 7 years (approx ₹3,571/month)</li>
              </ul>
            </Card>

            <Card>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">03 · Eligibility</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Category-wise Eligibility</h2>
              <div className="mt-4 divide-y divide-[#e4e4e4] text-[14px]">
                <p className="py-2"><strong>General:</strong> 50% marks, No income limit, Age 18–25</p>
                <p className="py-2"><strong>OBC:</strong> 45% marks, Income less than ₹3 lakhs, Age 18–25</p>
                <p className="py-2"><strong>SC/ST:</strong> 40% marks, Income less than ₹3 lakhs, Age 18–25</p>
                <p className="py-2"><strong>EWS:</strong> 50% marks, Income less than ₹3 lakhs, Age 18–25</p>
                <p className="py-2"><strong>Girls:</strong> 5% relaxation in marks, Age 18–25</p>
              </div>
            </Card>

            <Card tone="subtle">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">04 · Breakdown</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">How Academic Fee Is Calculated</h2>
              <p className="mt-3 text-[14px] text-[#011845]">
                <strong>Example:</strong> College academic fee = ₹3,00,000 per year
              </p>
              <ul className="mt-3 space-y-2 text-[14px] text-[#3a3f4a]">
                <li>• Academic Fee: ₹3,00,000 (paid directly to college)</li>
                <li>• Laptop / Books: Up to ₹50,000</li>
                <li>• Hostel / Mess: Up to ₹60,000</li>
                <li>• Travel / Other: Up to ₹30,000</li>
                <li className="font-semibold text-[#011845]">Total Eligible: ₹4,40,000 → Capped at ₹4,00,000</li>
              </ul>
            </Card>

            <Card>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">05 · Checklist</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Documents Required</h2>
              <div className="mt-4 space-y-2 text-[14px] text-[#3a3f4a]">
                <p><strong>Common for All:</strong> Bihar Domicile, 10th &amp; 12th Marksheets, Admission Letter, Aadhar Card, Photos, Bank Passbook</p>
                <p><strong>General:</strong> Income Certificate (for EWS)</p>
                <p><strong>OBC:</strong> OBC Non-Creamy Layer Certificate</p>
                <p><strong>SC/ST:</strong> Caste Certificate</p>
                <p><strong>EWS:</strong> EWS Certificate, Income Certificate</p>
                <p><strong>Girls:</strong> Birth Certificate, Parent Consent Letter</p>
              </div>
            </Card>

            <Card>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">06 · Repayment &amp; Application</p>
              <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">Repayment Terms &amp; Steps</h2>
              <p className="mt-3 text-[13px] text-[#52525c]">
                4-year course + 1-year moratorium = 5-year EMI holiday. Repayment spans 7 years after holiday (~₹3,571/month on ₹3L).
              </p>
              <ol className="mt-4 list-decimal pl-5 space-y-1.5 text-[14px] text-[#121212]">
                <li>Visit <a href="https://biharcreditcard.in" target="_blank" rel="noopener noreferrer" className="text-[#004ce5] underline">biharcreditcard.in</a></li>
                <li>Register with mobile number and email</li>
                <li>Fill application form &amp; upload documents</li>
                <li>Submit, note application number &amp; track online</li>
              </ol>
            </Card>
          </div>

          {/* Section 8: Eligible Colleges List */}
          <Card className="border-t-4 border-t-[#004ce5]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">
                  07 · Verified Directory
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                  Eligible Colleges Across India ({filteredColleges.length})
                </h2>
              </div>
              <Button variant="primary" onClick={() => setShowColleges(!showColleges)}>
                {showColleges ? "Hide Colleges" : "Show Eligible Colleges"}
              </Button>
            </div>

            {showColleges && (
              <div className="mt-6 border-t border-[#e4e4e4] pt-6">
                {loading ? (
                  <p className="text-[14px] text-[#52525c]">Loading colleges...</p>
                ) : (
                  <>
                    <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-12">
                      <div className="relative md:col-span-5">
                        <SearchIcon
                          size={15}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#616161]"
                        />
                        <Input
                          type="text"
                          placeholder="Search college..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <Select
                          value={selectedState}
                          onChange={(e) => setSelectedState(e.target.value)}
                        >
                          <option value="">All States ({states.length})</option>
                          {states.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div className="md:col-span-2">
                        <Select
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
                      <div className="md:col-span-2">
                        <Button variant="subtle" fullWidth onClick={clearFilters}>
                          Clear
                        </Button>
                      </div>
                    </div>

                    {filteredColleges.length === 0 ? (
                      <p className="py-8 text-center text-[14px] text-[#52525c]">
                        No colleges found.
                      </p>
                    ) : (
                      <div className="divide-y divide-[#e4e4e4] border border-[#e4e4e4]">
                        {paginatedColleges.map((college, idx) => (
                          <div
                            key={college.id}
                            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between hover:bg-[#fafaf9]"
                          >
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-[var(--font-mono)] text-[12px] text-[#616161]">
                                {(safePage - 1) * itemsPerPage + idx + 1}.
                              </span>
                              <strong className="text-[14px] text-[#011845]">
                                {college["College Name"]}
                              </strong>
                              <span className="text-[12px] text-[#52525c]">
                                ({college.State || "N/A"})
                              </span>
                              <Badge
                                tone={
                                  (college["Institute Type"] || college.college_type || "")
                                    .toLowerCase()
                                    .includes("gov")
                                    ? "success"
                                    : "warning"
                                }
                              >
                                {college["Institute Type"] || college.college_type || "Private"}
                              </Badge>
                            </div>
                            <a
                              href={`/bihar-college/${college.slug}`}
                              className="inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#004ce5] hover:underline shrink-0"
                            >
                              View Details <ArrowRightIcon size={13} />
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[12px] text-[#616161]">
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
                          <span className="px-3 text-[12px] font-semibold text-[#011845]">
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
          <div className="bg-[#011845] p-8 text-center text-white">
            <h2 className="font-[var(--font-display)] text-[24px] font-semibold">
              Need Help With Bihar Credit Card?
            </h2>
            <p className="mt-2 inline-flex items-center gap-2 text-[14px] text-white/85">
              <PhoneIcon size={15} className="text-[#7cc4ff]" />
              Helpline: 1800-123-4567 (Toll Free) · WhatsApp: +91-8926078461
            </p>
            <p className="mt-1 text-[14px] text-white/75">
              Email: support@biharcreditcard.in
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button href="/bihar-credit-card-eligible" variant="light">
                View Bihar Eligible Colleges
              </Button>
              <Button href="/colleges" variant="primary">
                Explore All Colleges
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
