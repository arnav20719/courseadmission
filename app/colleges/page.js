"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import CollegeCard from "../components/CollegeCard";
import {
  Container,
  Button,
  Chip,
  Input,
  Select,
  CollegeGridSkeleton,
} from "../components/ui";
import {
  SearchIcon,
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
        limit: 21,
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
    <div className="bg-white">
      {/* Slim Header: Breadcrumb, H1, Mono Result Count */}
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-9 sm:py-11">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#1d4ed8]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#0f172a]">Colleges</li>
            </ol>
          </nav>

          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0f172a]">
                College directory.
              </h1>
              <p className="mt-2 text-[14.5px] text-[#475569]">
                <span className="font-mono-num font-semibold text-[#0f172a]">
                  {pagination.total.toLocaleString("en-IN")}
                </span>{" "}
                matching records · showing{" "}
                <span className="font-mono-num font-semibold text-[#0f172a]">
                  {colleges.length}
                </span>{" "}
                on page{" "}
                <span className="font-mono-num font-semibold text-[#0f172a]">
                  {pagination.page}
                </span>
              </p>
            </div>

            <Button href="/compare" variant="secondary" size="md">
              Compare colleges
              <ArrowRightIcon size={14} />
            </Button>
          </div>
        </Container>
      </section>

      {/* Sticky Hairline Filter Bar */}
      <section className="sticky top-[64px] z-20 border-b border-[#e2e8f0] bg-white py-4">
        <Container>
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <SearchIcon
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]"
              />
              <Input
                type="search"
                aria-label="Search college name, city, or code"
                placeholder="Search name, city, or code..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="pl-9"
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

            <div className="md:col-span-3">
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
                aria-label="Filter by ownership type"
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
              >
                Clear
              </Button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Chip
              active={filters.bscc}
              onClick={() => handleFilterChange("bscc", !filters.bscc)}
            >
              BSCC Eligible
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
                handleFilterChange(
                  "type",
                  filters.type === "Government" ? "" : "Government"
                )
              }
            >
              Government
            </Chip>
            <Chip
              active={filters.type === "Private"}
              onClick={() =>
                handleFilterChange(
                  "type",
                  filters.type === "Private" ? "" : "Private"
                )
              }
            >
              Private
            </Chip>
          </div>
        </Container>
      </section>

      {/* Results Grid */}
      <section className="bg-[#f8fafc] py-10 sm:py-12">
        <Container>
          {errorMsg && (
            <div
              role="alert"
              className="mb-6 rounded-[6px] border border-[#fecaca] bg-[#fef2f2] p-4 text-[14px] font-medium text-[#b91c1c]"
            >
              {errorMsg}
            </div>
          )}

          {loading ? (
            <CollegeGridSkeleton count={9} />
          ) : colleges.length === 0 ? (
            <div className="rounded-[6px] border border-[#e2e8f0] bg-white p-12 text-center">
              <h2 className="font-display text-[22px] font-bold text-[#0f172a]">
                No colleges match your filters.
              </h2>
              <p className="mt-2 text-[14.5px] text-[#475569]">
                Clear one or more filters or broaden your search keyword.
              </p>
              <Button onClick={clearFilters} variant="primary" className="mt-6">
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {colleges.map((college) => (
                <CollegeCard key={college.id} college={college} headingAs="h2" />
              ))}
            </div>
          )}

          {!loading && pagination.totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              <Button
                variant="secondary"
                size="md"
                onClick={() => handlePageChange(pagination.page - 1)}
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
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
              >
                Next
                <ChevronRightIcon size={15} />
              </Button>
            </nav>
          )}
        </Container>
      </section>
    </div>
  );
}
