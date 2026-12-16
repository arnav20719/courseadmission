"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Container,
  Badge,
  Button,
  Input,
  Select,
  CollegeGridSkeleton,
} from "../components/ui";
import {
  SearchIcon,
  MapPinIcon,
  BuildingIcon,
  BookOpenIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "../components/ui/Icons";

export default function CollegesPage() {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({
    search: "",
    state: "",
    stream: "",
    type: "",
  });
  const [filtersReady, setFiltersReady] = useState(false);
  const [states, setStates] = useState([]);
  const [streams, setStreams] = useState([]);
  const [types, setTypes] = useState([]);

  const fetchColleges = useCallback(
    async (page = 1, activeFilters = filters) => {
      setLoading(true);
      setErrorMsg("");
      const params = new URLSearchParams({
        page,
        limit: 20,
        ...(activeFilters.search && { search: activeFilters.search }),
        ...(activeFilters.state && { state: activeFilters.state }),
        ...(activeFilters.stream && { stream: activeFilters.stream }),
        ...(activeFilters.type && { type: activeFilters.type }),
      });

      try {
        const res = await fetch(`/api/colleges?${params}`);
        const data = await res.json();
        setColleges(data.colleges || []);
        setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
      } catch (err) {
        console.error("Error:", err);
        setErrorMsg("Unable to load colleges right now. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  // Initialize URL query params + fetch filter metadata once
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const initialSearch = sp.get("search") || "";
    const initialStream = sp.get("stream") || "";
    if (initialSearch || initialStream) {
      requestAnimationFrame(() => {
        setFilters((prev) => ({
          ...prev,
          search: initialSearch || prev.search,
          stream: initialStream || prev.stream,
        }));
        setFiltersReady(true);
      });
    } else {
      requestAnimationFrame(() => setFiltersReady(true));
    }

    fetch("/api/colleges?limit=1000")
      .then((res) => res.json())
      .then((data) => {
        const allColleges = data.colleges || [];
        setStates([...new Set(allColleges.map((c) => c.state).filter(Boolean))].sort());
        setStreams([...new Set(allColleges.map((c) => c.stream).filter(Boolean))].sort());
        setTypes([...new Set(allColleges.map((c) => c.type).filter(Boolean))].sort());
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!filtersReady) return;
    fetchColleges(1, filters);
  }, [filters, filtersReady, fetchColleges]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ search: "", state: "", stream: "", type: "" });
  };

  const hasActiveFilters = Boolean(
    filters.search || filters.state || filters.stream || filters.type
  );

  return (
    <div className="bg-white">
      {/* Subpage Hero */}
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#004ce5]">
            &lt; College Directory &gt;
          </p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-[var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#011845]">
                Explore Colleges Across India
              </h1>
              <p className="mt-2.5 text-[15px] text-[#52525c]">
                Showing <strong className="text-[#011845]">{colleges.length}</strong> of{" "}
                <strong className="text-[#011845]">{pagination.total}</strong> listed institutions
              </p>
            </div>
            <Button href="/compare" variant="secondary" size="md">
              Compare Colleges
              <ArrowRightIcon size={14} />
            </Button>
          </div>
        </Container>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#e4e4e4] bg-[#fafaf9] py-5">
        <Container>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <SearchIcon
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#616161]"
              />
              <Input
                type="text"
                aria-label="Search colleges by name"
                placeholder="Search colleges by name..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="md:col-span-2">
              <Select
                aria-label="Filter by state"
                value={filters.state}
                onChange={(e) => handleFilterChange("state", e.target.value)}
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
                aria-label="Filter by stream"
                value={filters.stream}
                onChange={(e) => handleFilterChange("stream", e.target.value)}
              >
                <option value="">All Streams ({streams.length})</option>
                {streams.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-2">
              <Select
                aria-label="Filter by college type"
                value={filters.type}
                onChange={(e) => handleFilterChange("type", e.target.value)}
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
              <Button
                variant="subtle"
                fullWidth
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="h-[44px]"
              >
                Clear
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Results Grid */}
      <section className="py-10 sm:py-14">
        <Container>
          {errorMsg && (
            <div
              role="alert"
              className="mb-6 border border-[#fecaca] bg-[#fee2e2] p-4 text-[14px] text-[#b91c1c]"
            >
              {errorMsg}
            </div>
          )}

          {loading ? (
            <CollegeGridSkeleton count={9} />
          ) : colleges.length === 0 ? (
            <div className="border border-[#e4e4e4] bg-[#fafaf9] p-12 text-center">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                No colleges match your filters
              </h2>
              <p className="mt-2 text-[14px] text-[#52525c]">
                Try clearing one or more filters or broadening your search term.
              </p>
              <Button onClick={clearFilters} variant="primary" className="mt-6">
                Reset All Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {colleges.map((college) => (
                <Link
                  key={college.id}
                  href={`/colleges/${college.slug}`}
                  className="group flex flex-col justify-between border border-[#e4e4e4] bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#004ce5]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        tone={
                          college.type?.toLowerCase().includes("gov")
                            ? "success"
                            : "blue"
                        }
                      >
                        <BuildingIcon size={12} />
                        {college.type || "College"}
                      </Badge>
                      {college.stream && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#616161]">
                          {college.stream}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-[var(--font-display)] text-[19px] font-semibold leading-[1.3] text-[#011845] group-hover:text-[#004ce5] transition-colors">
                      {college.name}
                    </h2>

                    <div className="mt-4 space-y-1.5 text-[13px] text-[#52525c]">
                      <p className="flex items-center gap-2">
                        <MapPinIcon size={14} className="shrink-0 text-[#004ce5]" />
                        <span>
                          {college.city}
                          {college.city && college.state ? ", " : ""}
                          {college.state}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <BookOpenIcon size={14} className="shrink-0 text-[#004ce5]" />
                        <span>{college.stream || "Multiple Streams"}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#e4e4e4] pt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#011845] group-hover:text-[#004ce5]">
                    <span>View Details</span>
                    <ArrowRightIcon size={14} />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => fetchColleges(pagination.page - 1, filters)}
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
                onClick={() => fetchColleges(pagination.page + 1, filters)}
                disabled={pagination.page === pagination.totalPages}
                className="min-h-[44px]"
              >
                Next
                <ChevronRightIcon size={15} />
              </Button>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
