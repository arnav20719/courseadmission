"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
  Container,
  Badge,
  Button,
  Chip,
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
    bscc: false,
    naac: false,
  });
  const [filtersReady, setFiltersReady] = useState(false);
  const initialPageRef = useRef(1);
  const [states, setStates] = useState([]);
  const [streams, setStreams] = useState([]);
  const [types, setTypes] = useState([]);

  const syncUrl = useCallback((activeFilters, page = 1) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (activeFilters.search) params.set("search", activeFilters.search);
    if (activeFilters.state) params.set("state", activeFilters.state);
    if (activeFilters.stream) params.set("stream", activeFilters.stream);
    if (activeFilters.type) params.set("type", activeFilters.type);
    if (activeFilters.bscc) params.set("bscc", "true");
    if (activeFilters.naac) params.set("naac", "true");
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, []);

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
        ...(activeFilters.bscc && { bscc: "true" }),
        ...(activeFilters.naac && { naac: "true" }),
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

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const initialFilters = {
      search: sp.get("search") || "",
      state: sp.get("state") || "",
      stream: sp.get("stream") || "",
      type: sp.get("type") || "",
      bscc: sp.get("bscc") === "true",
      naac: sp.get("naac") === "true",
    };
    initialPageRef.current = Math.max(1, Number(sp.get("page")) || 1);

    requestAnimationFrame(() => {
      setFilters(initialFilters);
      setFiltersReady(true);
    });

    fetch("/api/colleges?limit=1")
      .then((res) => res.json())
      .then((data) => {
        if (data.facets) {
          setStates(data.facets.states || []);
          setStreams(data.facets.streams || []);
          setTypes(data.facets.types || []);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!filtersReady) return;
    const targetPage = initialPageRef.current;
    initialPageRef.current = 1;
    syncUrl(filters, targetPage);
    fetchColleges(targetPage, filters);
  }, [filters, filtersReady, fetchColleges, syncUrl]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ search: "", state: "", stream: "", type: "", bscc: false, naac: false });
  };

  const handlePageChange = (newPage) => {
    syncUrl(filters, newPage);
    fetchColleges(newPage, filters);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hasActiveFilters = Boolean(
    filters.search || filters.state || filters.stream || filters.type || filters.bscc || filters.naac
  );

  return (
    <div className="bg-[#faf7f2]">
      {/* Subpage Hero */}
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-12 sm:py-14">
        <Container>
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0f5c56]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d97706]" aria-hidden="true" />
            College Directory
          </span>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-[var(--font-display)] text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#162120]">
                Explore colleges across India.
              </h1>
              <p className="mt-2.5 text-[15px] text-[#4b5856]">
                Showing <strong className="text-[#162120]">{colleges.length}</strong> of{" "}
                <strong className="text-[#162120]">{pagination.total.toLocaleString()}</strong> listed institutions
              </p>
            </div>
            <Button href="/compare" variant="secondary" size="md">
              Compare Colleges
              <ArrowRightIcon size={14} />
            </Button>
          </div>
        </Container>
      </section>

      {/* Filter Bar + Quick Chips */}
      <section className="border-b border-[#e3ddd1] bg-white py-5">
        <Container>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <SearchIcon
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#62706e]"
              />
              <Input
                type="text"
                aria-label="Search colleges by name"
                placeholder="Search college name, city, or AISHE code..."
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

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Chip
              active={filters.bscc}
              onClick={() => handleFilterChange("bscc", !filters.bscc)}
            >
              Bihar Credit Card Eligible
            </Chip>
            <Chip
              active={filters.naac}
              onClick={() => handleFilterChange("naac", !filters.naac)}
            >
              NAAC Accredited
            </Chip>
            <Chip
              active={filters.type === "Government"}
              onClick={() =>
                handleFilterChange("type", filters.type === "Government" ? "" : "Government")
              }
            >
              Government
            </Chip>
            <Chip
              active={filters.type === "Private"}
              onClick={() =>
                handleFilterChange("type", filters.type === "Private" ? "" : "Private")
              }
            >
              Private
            </Chip>
          </div>
        </Container>
      </section>

      {/* Results Grid */}
      <section className="py-10 sm:py-14">
        <Container>
          {errorMsg && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-[#fecaca] bg-[#fee2e2] p-4 text-[14px] text-[#b91c1c]"
            >
              {errorMsg}
            </div>
          )}

          {loading ? (
            <CollegeGridSkeleton count={9} />
          ) : colleges.length === 0 ? (
            <div className="rounded-xl border border-[#e3ddd1] bg-white p-12 text-center">
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                No colleges match your filters.
              </h2>
              <p className="mt-2 text-[14px] text-[#4b5856]">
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
                  className="group flex flex-col justify-between rounded-xl border border-[#e3ddd1] bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#0f5c56]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        tone={
                          college.type?.toLowerCase().includes("gov")
                            ? "success"
                            : "teal"
                        }
                      >
                        <BuildingIcon size={12} />
                        {college.type || "College"}
                      </Badge>
                      {college.stream && (
                        <span className="text-[11.5px] font-semibold text-[#62706e]">
                          {college.stream}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-[var(--font-display)] text-[19px] font-semibold leading-[1.3] text-[#162120] group-hover:text-[#0f5c56] transition-colors">
                      {college.name}
                    </h2>

                    <div className="mt-4 space-y-1.5 text-[13px] text-[#4b5856]">
                      <p className="flex items-center gap-2">
                        <MapPinIcon size={14} className="shrink-0 text-[#0f5c56]" />
                        <span>
                          {college.city}
                          {college.city && college.state ? ", " : ""}
                          {college.state}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <BookOpenIcon size={14} className="shrink-0 text-[#0f5c56]" />
                        <span>
                          {college.stream}
                          {college.establishedYear ? ` · Est. ${college.establishedYear}` : ""}
                        </span>
                      </p>
                    </div>

                    {(college.naacGrade || college.bsccEligible) && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {college.naacGrade && (
                          <Badge tone="teal">NAAC {college.naacGrade}</Badge>
                        )}
                        {college.bsccEligible && (
                          <Badge tone="marigold">BSCC Eligible</Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#e3ddd1] pt-4 text-[13px] font-semibold text-[#0f5c56]">
                    <span>
                      {college.fees_ug_inr
                        ? `₹${college.fees_ug_inr.toLocaleString()}/yr`
                        : "View details"}
                    </span>
                    <ArrowRightIcon
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!loading && pagination.totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
              >
                <ChevronLeftIcon size={15} />
                Previous
              </Button>
              <span className="text-[13px] font-medium text-[#4b5856]">
                Page <strong className="text-[#162120]">{pagination.page}</strong> of{" "}
                <strong className="text-[#162120]">{pagination.totalPages}</strong>
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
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
