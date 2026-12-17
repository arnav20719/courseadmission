"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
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
  BuildingIcon,
  BookOpenIcon,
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
        limit: 50,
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

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-16">
        <Container>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline"
          >
            <ChevronLeftIcon size={15} />
            Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.1] text-[#162120]">
            Compare colleges side by side.
          </h1>
          <p className="mt-2.5 max-w-[640px] text-[15px] text-[#4b5856]">
            Select up to 3 colleges to compare annual fees, stream focus,
            ownership type, and location in one structured matrix.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          {/* Comparison Matrix */}
          {selectedColleges.length > 0 && (
            <div className="mb-12">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                  Comparison Matrix ({selectedColleges.length}/3)
                </h2>
                <Button variant="danger" size="sm" onClick={clearComparison}>
                  Clear All
                </Button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#082e2b]">
                <table className="w-full min-w-[640px] border-collapse bg-white text-left text-[14px]">
                  <thead>
                    <tr className="bg-[#082e2b] text-white">
                      <th className="w-48 p-4 text-[12px] font-semibold uppercase tracking-[0.08em]">
                        Parameter
                      </th>
                      {selectedColleges.map((college) => (
                        <th key={college.id} className="min-w-[220px] p-4 border-l border-white/15">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-[var(--font-display)] text-[15px] font-semibold">
                              {college.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCompare(college.id)}
                              aria-label={`Remove ${college.name}`}
                              className="inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[#b91c1c] text-white cursor-pointer hover:bg-[#991b1b]"
                            >
                              <CloseIcon size={13} />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e4e4]">
                    <tr>
                      <th className="bg-[#fafaf9] p-4 font-semibold text-[#011845]">
                        Location
                      </th>
                      {selectedColleges.map((college) => (
                        <td key={college.id} className="p-4 border-l border-[#e4e4e4] text-[#121212]">
                          {college.city}, {college.state}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="bg-[#fafaf9] p-4 font-semibold text-[#011845]">
                        Type
                      </th>
                      {selectedColleges.map((college) => (
                        <td key={college.id} className="p-4 border-l border-[#e4e4e4]">
                          <Badge
                            tone={
                              college.type?.toLowerCase().includes("gov")
                                ? "success"
                                : "blue"
                            }
                          >
                            {college.type}
                          </Badge>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="bg-[#fafaf9] p-4 font-semibold text-[#011845]">
                        Stream
                      </th>
                      {selectedColleges.map((college) => (
                        <td key={college.id} className="p-4 border-l border-[#e4e4e4] text-[#121212]">
                          {college.stream}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="bg-[#fafaf9] p-4 font-semibold text-[#011845]">
                        Fees (per year)
                      </th>
                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="p-4 border-l border-[#e4e4e4] font-semibold text-[#004ce5]"
                        >
                          {college.fees_ug_inr
                            ? `₹${college.fees_ug_inr.toLocaleString()}`
                            : "Not available"}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Selection Section */}
          <div>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                {selectedColleges.length === 0
                  ? "Select Colleges to Compare"
                  : "Add More Colleges (Max 3)"}
              </h2>
              <Badge tone="blue">{selectedColleges.length} / 3 Selected</Badge>
            </div>

            <div className="relative mb-6">
              <SearchIcon
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#616161]"
              />
              <Input
                type="text"
                aria-label="Search colleges by name"
                placeholder="Search colleges by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {loading ? (
              <CollegeGridSkeleton count={6} />
            ) : filteredColleges.length === 0 ? (
              <div className="border border-[#e4e4e4] bg-[#fafaf9] p-12 text-center text-[#52525c]">
                No colleges found matching your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredColleges.map((college) => {
                  const isSelected = Boolean(
                    selectedColleges.find((c) => c.id === college.id)
                  );
                  return (
                    <div
                      key={college.id}
                      className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                        isSelected
                          ? "border-[#0f5c56] bg-[#e4f2ef]/55"
                          : "border-[#e3ddd1] bg-white hover:border-[#0f5c56]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Badge tone={isSelected ? "primary" : "neutral"}>
                            <BuildingIcon size={12} />
                            {college.type}
                          </Badge>
                          {isSelected && (
                            <CheckCircleIcon size={18} className="text-[#0f5c56]" />
                          )}
                        </div>
                        <h3 className="mt-3 font-[var(--font-display)] text-[18px] font-semibold text-[#162120]">
                          {college.name}
                        </h3>
                        <div className="mt-3 space-y-1 text-[13px] text-[#4b5856]">
                          <p className="flex items-center gap-2">
                            <MapPinIcon size={14} className="text-[#0f5c56]" />
                            {college.city}, {college.state}
                          </p>
                          <p className="flex items-center gap-2">
                            <BookOpenIcon size={14} className="text-[#0f5c56]" />
                            {college.stream}
                          </p>
                        </div>
                        <p className="mt-4 text-[14px] font-semibold text-[#162120]">
                          {college.fees_ug_inr
                            ? `₹${college.fees_ug_inr.toLocaleString()}/year`
                            : "Fees: Not available"}
                        </p>
                      </div>

                      <div className="mt-5">
                        {isSelected ? (
                          <Button
                            variant="subtle"
                            fullWidth
                            onClick={() => removeFromCompare(college.id)}
                          >
                            Remove from Compare
                          </Button>
                        ) : (
                          <Button
                            variant="primary"
                            fullWidth
                            onClick={() => addToCompare(college)}
                          >
                            Add to Compare
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {pagination.totalPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => fetchColleges(pagination.page - 1, searchTerm)}
                  disabled={pagination.page === 1}
                  className="min-h-[44px]"
                >
                  <ChevronLeftIcon size={15} />
                  Previous
                </Button>
                <span className="inline-flex min-h-[44px] items-center bg-[#011845] px-5 text-[13px] font-semibold text-white">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => fetchColleges(pagination.page + 1, searchTerm)}
                  disabled={pagination.page === pagination.totalPages}
                  className="min-h-[44px]"
                >
                  Next
                  <ChevronRightIcon size={15} />
                </Button>
              </div>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
