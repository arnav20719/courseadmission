"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import {
  Container,
  Badge,
  Button,
  Input,
  CollegeGridSkeleton,
} from "../components/ui";
import {
  SearchIcon,
  CloseIcon,
  MapPinIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckCircleIcon,
} from "../components/ui/Icons";

export default function ComparePage() {
  const [colleges, setColleges] = useState([]);
  const [selectedColleges, setSelectedColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  const fetchColleges = useCallback(
    async (page = 1, term = searchTerm) => {
      setLoading(true);
      const params = new URLSearchParams({
        page,
        limit: 24,
        ...(term && { search: term }),
      });

      try {
        const res = await fetch(`/api/colleges?${params}`);
        const data = await res.json();
        setColleges(data.colleges || []);
        setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    },
    [searchTerm]
  );

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("compareColleges") || "[]");
      if (Array.isArray(saved) && saved.length > 0) {
        requestAnimationFrame(() => setSelectedColleges(saved.slice(0, 3)));
      }
    } catch {
      // ignore storage errors
    }
    fetchColleges(1, searchTerm);
  }, [searchTerm, fetchColleges]);

  const addToCompare = (college) => {
    if (selectedColleges.length >= 3) {
      alert("You can compare up to 3 colleges at a time.");
      return;
    }
    if (!selectedColleges.find((c) => c.id === college.id)) {
      const next = [...selectedColleges, college];
      setSelectedColleges(next);
      try {
        localStorage.setItem("compareColleges", JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  };

  const removeFromCompare = (collegeId) => {
    const next = selectedColleges.filter((c) => c.id !== collegeId);
    setSelectedColleges(next);
    try {
      localStorage.setItem("compareColleges", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const clearComparison = () => {
    setSelectedColleges([]);
    try {
      localStorage.removeItem("compareColleges");
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-white">
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-10 sm:py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#1d4ed8]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#0f172a]">Compare Colleges</li>
            </ol>
          </nav>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0f172a]">
                Compare colleges side by side.
              </h1>
              <p className="mt-2 max-w-[620px] text-[14.5px] text-[#475569]">
                Select up to three institutions to compare record codes, location,
                ownership type, stream, BSCC status, and available annual fees.
              </p>
            </div>
            <Badge tone="mono">{selectedColleges.length} / 3 Selected</Badge>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container className="space-y-12">
          {/* Comparison Table with Sticky First Column */}
          {selectedColleges.length > 0 && (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-[20px] font-bold text-[#0f172a]">
                  Comparison matrix
                </h2>
                <Button variant="secondary" size="sm" onClick={clearComparison}>
                  Clear all
                </Button>
              </div>

              <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
                <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-[#0f172a] text-white">
                      <th className="sticky left-0 z-10 w-44 bg-[#0f172a] p-4 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] border-r border-white/15">
                        Parameter
                      </th>
                      {selectedColleges.map((college) => {
                        const formatted = formatCollegeName(college.name);
                        return (
                          <th
                            key={college.id}
                            className="min-w-[230px] p-4 border-l border-white/15 align-top"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <span
                                title={formatted.name}
                                className="font-display text-[14.5px] font-bold leading-snug text-white break-words line-clamp-2"
                              >
                                {formatted.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFromCompare(college.id)}
                                aria-label={`Remove ${formatted.name}`}
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-white/25 text-white cursor-pointer hover:bg-[#b91c1c] hover:border-[#b91c1c]"
                              >
                                <CloseIcon size={13} />
                              </button>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    <tr>
                      <th className="sticky left-0 z-10 bg-[#f8fafc] p-4 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] border-r border-[#e2e8f0]">
                        Code
                      </th>
                      {selectedColleges.map((college) => {
                        const formatted = formatCollegeName(college.name);
                        const code = resolveDisplayCode(
                          formatted.code,
                          college.bsccCode,
                          college.aisheCode
                        );
                        return (
                          <td
                            key={college.id}
                            className="p-4 border-l border-[#e2e8f0] font-mono-num text-[13px] text-[#0f172a]"
                          >
                            {code || "—"}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <th className="sticky left-0 z-10 bg-[#f8fafc] p-4 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] border-r border-[#e2e8f0]">
                        Location
                      </th>
                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="p-4 border-l border-[#e2e8f0] text-[#0f172a]"
                        >
                          {[college.city, college.state].filter(Boolean).join(", ") || "—"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="sticky left-0 z-10 bg-[#f8fafc] p-4 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] border-r border-[#e2e8f0]">
                        Ownership
                      </th>
                      {selectedColleges.map((college) => (
                        <td key={college.id} className="p-4 border-l border-[#e2e8f0]">
                          <Badge
                            tone={
                              String(college.type || "").toLowerCase().includes("gov")
                                ? "success"
                                : "neutral"
                            }
                          >
                            {college.type || "—"}
                          </Badge>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="sticky left-0 z-10 bg-[#f8fafc] p-4 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] border-r border-[#e2e8f0]">
                        Stream
                      </th>
                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="p-4 border-l border-[#e2e8f0] text-[#0f172a]"
                        >
                          {college.stream || "—"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="sticky left-0 z-10 bg-[#f8fafc] p-4 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] border-r border-[#e2e8f0]">
                        BSCC Status
                      </th>
                      {selectedColleges.map((college) => (
                        <td key={college.id} className="p-4 border-l border-[#e2e8f0]">
                          {college.bsccEligible ? (
                            <Badge tone="amber">BSCC Eligible</Badge>
                          ) : (
                            <span className="text-[#475569]">Not listed</span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="sticky left-0 z-10 bg-[#f8fafc] p-4 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] border-r border-[#e2e8f0]">
                        Annual Fee
                      </th>
                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="p-4 border-l border-[#e2e8f0] font-mono-num font-semibold text-[#0f172a]"
                        >
                          {college.fees_ug_inr
                            ? `₹${college.fees_ug_inr.toLocaleString("en-IN")}/yr`
                            : "Not available"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="sticky left-0 z-10 bg-[#f8fafc] p-4 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] border-r border-[#e2e8f0]">
                        Record
                      </th>
                      {selectedColleges.map((college) => (
                        <td key={college.id} className="p-4 border-l border-[#e2e8f0]">
                          <Link
                            href={`/colleges/${college.slug}`}
                            className="font-semibold text-[#1d4ed8] hover:underline"
                          >
                            View details →
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Picker Grid */}
          <div>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#0f172a]">
                {selectedColleges.length === 0
                  ? "Select colleges to compare"
                  : "Add more colleges (max 3)"}
              </h2>
              <span className="font-mono-num text-[12.5px] text-[#475569]">
                {pagination.total.toLocaleString("en-IN")} records available
              </span>
            </div>

            <div className="relative mb-6 max-w-xl">
              <SearchIcon
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]"
              />
              <Input
                type="search"
                aria-label="Search colleges by name or city"
                placeholder="Search colleges by name, city, or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            {loading ? (
              <CollegeGridSkeleton count={6} />
            ) : colleges.length === 0 ? (
              <div className="rounded-[6px] border border-[#e2e8f0] bg-[#f8fafc] p-12 text-center text-[#475569]">
                No colleges found matching your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {colleges.map((college) => {
                  const isSelected = Boolean(
                    selectedColleges.find((c) => c.id === college.id)
                  );
                  const formatted = formatCollegeName(college.name);
                  const code = resolveDisplayCode(
                    formatted.code,
                    college.bsccCode,
                    college.aisheCode
                  );
                  const isGov = String(college.type || "").toLowerCase().includes("gov");

                  return (
                    <div
                      key={college.id}
                      className={`flex h-full min-w-0 flex-col justify-between rounded-[6px] border p-5 transition-colors ${
                        isSelected
                          ? "border-[#1d4ed8] bg-[#eff6ff]/40"
                          : "border-[#e2e8f0] bg-white hover:border-[#0f172a]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge tone={isGov ? "success" : "neutral"}>
                            {college.type || "Institution"}
                          </Badge>
                          {isSelected ? (
                            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1d4ed8]">
                              <CheckCircleIcon size={14} /> Selected
                            </span>
                          ) : code ? (
                            <span className="font-mono-num text-[11px] text-[#475569]">
                              CODE: {code}
                            </span>
                          ) : null}
                        </div>

                        <h3
                          title={formatted.name}
                          className="mt-3 font-display text-[17px] font-bold leading-[1.3] text-[#0f172a] break-words line-clamp-2"
                        >
                          {formatted.name}
                        </h3>

                        <p className="mt-2.5 flex items-center gap-1.5 text-[13px] text-[#475569] min-w-0">
                          <MapPinIcon size={13} className="shrink-0" />
                          <span className="truncate">
                            {[college.city, college.state].filter(Boolean).join(", ")}
                          </span>
                        </p>
                        <p className="mt-1 text-[12.5px] text-[#475569]">
                          {college.stream}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#e2e8f0] pt-4 space-y-3">
                        <p className="font-mono-num text-[13px] font-semibold text-[#0f172a]">
                          {college.fees_ug_inr
                            ? `₹${college.fees_ug_inr.toLocaleString("en-IN")}/yr`
                            : "Fees not listed"}
                        </p>
                        {isSelected ? (
                          <Button
                            variant="subtle"
                            fullWidth
                            onClick={() => removeFromCompare(college.id)}
                          >
                            Remove
                          </Button>
                        ) : (
                          <Button
                            variant="primary"
                            fullWidth
                            onClick={() => addToCompare(college)}
                          >
                            Add to compare
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {pagination.totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => fetchColleges(pagination.page - 1, searchTerm)}
                  disabled={pagination.page === 1}
                >
                  <ChevronLeftIcon size={15} />
                  Previous
                </Button>
                <span className="inline-flex min-h-[44px] items-center border border-[#e2e8f0] bg-white px-4 font-mono-num text-[13px] font-semibold text-[#0f172a]">
                  Page {pagination.page} / {pagination.totalPages.toLocaleString("en-IN")}
                </span>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => fetchColleges(pagination.page + 1, searchTerm)}
                  disabled={pagination.page === pagination.totalPages}
                >
                  Next
                  <ChevronRightIcon size={15} />
                </Button>
              </nav>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
