"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import {
  Container,
  Badge,
  Button,
  Input,
  Select,
  TableSkeleton,
} from "../components/ui";
import {
  ArrowRightIcon,
  PhoneIcon,
  SearchIcon,
} from "../components/ui/Icons";

const DOC_CHECKLIST = [
  "Bihar domicile / residence certificate",
  "Class 10 and Class 12 marksheets and passing certificates",
  "Admission offer / bonafide letter from an eligible institution",
  "Aadhaar card, PAN card (if available), and passport-size photographs",
  "Student savings bank passbook copy (with IFSC code)",
  "Category / EWS / income certificate (where applicable)",
  "Institution fee structure letter detailing tuition, hostel, and books",
];

export default function BiharCreditCardPage() {
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(true);
  const [types, setTypes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  useEffect(() => {
    fetch("/api/bihar-eligible-colleges")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setColleges(data);
          const uniqueTypes = [
            ...new Set(data.map((c) => c["Institute Type"]).filter(Boolean)),
          ].sort();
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

  const districts = useMemo(() => {
    const base = selectedState
      ? colleges.filter((c) => c.State === selectedState)
      : colleges;
    return [
      ...new Set(
        base.map((c) => c["District Name"]).filter((d) => d && d !== "—")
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
    <div className="bg-white">
      {/* Navy Flagship Header */}
      <section className="bg-[#0f172a] py-14 md:py-18 text-white border-b border-white/10">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#cbd5e1]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-semibold">Bihar Student Credit Card</li>
            </ol>
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="eyebrow-dark">Financial Aid Directory · MNSSBY</span>
              <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                Bihar Student Credit Card{" "}
                <span className="headline-italic-dark">directory.</span>
              </h1>
              <p className="max-w-[640px] text-[15.5px] leading-[1.6] text-[#cbd5e1]">
                Verify eligible institutions across India by state, district,
                portal code, and ownership type before planning education loan
                support up to ₹4 Lakh.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <Button href="#bscc-directory" variant="primary" size="md">
                Search eligible list
                <ArrowRightIcon size={14} />
              </Button>
              <Button href="/bihar-credit-card-eligible" variant="outline-light" size="md">
                Bihar state table
              </Button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
            {[
              { val: "₹4 Lakh", label: "Maximum loan cap" },
              { val: "0%*", label: "Subsidized interest note" },
              { val: "₹0", label: "Collateral requirement" },
              {
                val: colleges.length ? colleges.length.toLocaleString("en-IN") : "—",
                label: "Indexed BSCC records",
              },
            ].map((s) => (
              <div key={s.label} className="border-r border-b border-white/15 p-5">
                <p className="font-mono-num text-[24px] font-semibold text-white">
                  {s.val}
                </p>
                <p className="mt-1 text-[12.5px] text-[#cbd5e1]">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Scheme Rules & Numbered Document Checklist */}
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-14 md:py-16">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="eyebrow">01 · Eligibility &amp; Terms</span>
              <h2 className="mt-3 font-display text-[24px] font-extrabold text-[#0f172a]">
                Category rules &amp; fee cap summary
              </h2>
            </div>

            <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
              <table className="w-full border-collapse text-left text-[13.5px]">
                <thead className="bg-[#f1f5f9] text-[#0f172a]">
                  <tr>
                    <th className="p-3.5 font-semibold border-b border-[#e2e8f0]">Category</th>
                    <th className="p-3.5 font-semibold border-b border-[#e2e8f0]">Min Marks</th>
                    <th className="p-3.5 font-semibold border-b border-[#e2e8f0]">Family Income</th>
                    <th className="p-3.5 font-semibold border-b border-[#e2e8f0]">Age</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {[
                    ["General", "50%", "No income limit", "18–25 yrs"],
                    ["OBC", "45%", "Under ₹3 Lakh", "18–25 yrs"],
                    ["SC / ST", "40%", "Under ₹3 Lakh", "18–25 yrs"],
                    ["EWS", "50%", "Under ₹3 Lakh", "18–25 yrs"],
                    ["Girls", "5% relaxation", "Per category", "18–25 yrs"],
                  ].map(([cat, marks, inc, age]) => (
                    <tr key={cat}>
                      <td className="p-3.5 font-semibold text-[#0f172a]">{cat}</td>
                      <td className="p-3.5 font-mono-num text-[#475569]">{marks}</td>
                      <td className="p-3.5 text-[#475569]">{inc}</td>
                      <td className="p-3.5 font-mono-num text-[#475569]">{age}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border border-[#e2e8f0] bg-white p-5 space-y-2 text-[13.5px] text-[#475569]">
              <p className="font-semibold text-[#0f172a]">
                Official MNSSBY application portal
              </p>
              <p>
                Always confirm current interest rules, institution approval, and
                eligible courses directly on{" "}
                <a
                  href="https://www.7nishchay-yuvaupmission.bihar.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1d4ed8] underline underline-offset-2"
                >
                  7nishchay-yuvaupmission.bihar.gov.in
                </a>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="eyebrow">02 · Document checklist</span>
              <h2 className="mt-3 font-display text-[24px] font-extrabold text-[#0f172a]">
                Papers to keep ready
              </h2>
            </div>

            <ol className="border border-[#e2e8f0] bg-white divide-y divide-[#e2e8f0]">
              {DOC_CHECKLIST.map((doc, idx) => (
                <li key={doc} className="flex items-start gap-3.5 px-4 py-3.5 text-[13.5px]">
                  <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8] pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[#0f172a]">{doc}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Live Directory Table */}
      <section id="bscc-directory" className="py-14 md:py-16">
        <Container className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">03 · Eligible list</span>
              <h2 className="mt-3 font-display text-[24px] font-extrabold text-[#0f172a]">
                Search BSCC institutions
              </h2>
            </div>
            <p className="font-mono-num text-[13px] text-[#475569]">
              {filteredColleges.length.toLocaleString("en-IN")} matching records
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <SearchIcon
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]"
              />
              <Input
                type="search"
                aria-label="Search college, district, or code"
                placeholder="Search college, district, code, pincode..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9"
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

          {loading ? (
            <TableSkeleton rows={10} />
          ) : (
            <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
              <table className="w-full min-w-[760px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="bg-[#0f172a] text-white font-mono-num text-[11px] uppercase tracking-[0.08em]">
                    <th className="p-3.5 w-24">Code</th>
                    <th className="p-3.5">Institution</th>
                    <th className="p-3.5 w-48">Location</th>
                    <th className="p-3.5 w-32">Type</th>
                    <th className="p-3.5 w-32">Status</th>
                    <th className="p-3.5 w-28 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {paginatedColleges.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-10 text-center text-[#475569]">
                        No BSCC records match your filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedColleges.map((college) => {
                      const formatted = formatCollegeName(college["College Name"]);
                      const code = resolveDisplayCode(
                        formatted.code,
                        college.collegeCode
                      );
                      const typeLabel =
                        college["Institute Type"] || college.college_type || "Private";
                      const isGov = typeLabel.toLowerCase().includes("gov");
                      return (
                        <tr key={college.id} className="hover:bg-[#f8fafc]">
                          <td className="p-3.5 font-mono-num text-[12px] text-[#475569]">
                            {code || "—"}
                          </td>
                          <td className="p-3.5 max-w-[360px]">
                            <p
                              title={formatted.name}
                              className="font-semibold text-[#0f172a] break-words line-clamp-2"
                            >
                              {formatted.name}
                            </p>
                          </td>
                          <td className="p-3.5 text-[#475569]">
                            {[college["District Name"], college.State]
                              .filter((v) => v && v !== "—")
                              .join(", ") || "—"}
                          </td>
                          <td className="p-3.5">
                            <Badge tone={isGov ? "success" : "neutral"}>
                              {typeLabel}
                            </Badge>
                          </td>
                          <td className="p-3.5">
                            <Badge tone="amber">BSCC Eligible</Badge>
                          </td>
                          <td className="p-3.5 text-right">
                            <Link
                              href={`/bihar-college/${college.slug}`}
                              className="inline-flex items-center gap-1 font-semibold text-[#1d4ed8] hover:underline whitespace-nowrap"
                            >
                              View <ArrowRightIcon size={12} />
                            </Link>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="font-mono-num text-[12.5px] text-[#475569]">
                Showing {paginatedColleges.length} of{" "}
                {filteredColleges.length.toLocaleString("en-IN")} records
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                >
                  Previous
                </Button>
                <span className="inline-flex min-h-[44px] items-center border border-[#e2e8f0] bg-white px-4 font-mono-num text-[13px] font-semibold text-[#0f172a]">
                  {safePage} / {totalPages}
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
            </div>
          )}
        </Container>
      </section>

      {/* Navy Help Band */}
      <section className="bg-[#0f172a] py-12 text-white">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-[22px] font-extrabold text-white">
              Need help verifying a BSCC college code?
            </h2>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[14px] text-[#cbd5e1]">
              <PhoneIcon size={15} className="text-[#3b82f6]" />
              <span className="font-mono-num">{SITE.phone}</span>
              <span aria-hidden="true">·</span>
              <span>{SITE.email}</span>
            </p>
          </div>
          <Button href="/counselling" variant="primary" size="md">
            Book free call
            <ArrowRightIcon size={14} />
          </Button>
        </Container>
      </section>
    </div>
  );
}
