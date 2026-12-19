"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import CollegeCard from "../components/CollegeCard";
import {
  Container,
  Button,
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

const ITEMS_PER_PAGE = 21;

export default function MedicalPage() {
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [loading, setLoading] = useState(true);
  const [states, setStates] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch("/api/bihar-eligible-colleges")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const medicalColleges = data.filter((college) => {
            const name = (college["College Name"] || "").toLowerCase();
            const type = (college["Institute Type"] || "").toLowerCase();
            return (
              name.includes("medical") ||
              name.includes("nursing") ||
              name.includes("pharmacy") ||
              name.includes("dental") ||
              name.includes("ayurveda") ||
              name.includes("homeopathy") ||
              type === "medical"
            );
          });
          setColleges(medicalColleges);
          const uniqueStates = [
            ...new Set(medicalColleges.map((c) => c.State).filter(Boolean)),
          ].sort();
          setStates(uniqueStates);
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
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c["College Name"]?.toLowerCase().includes(q) ||
          String(c.collegeCode || "").toLowerCase().includes(q)
      );
    }
    if (selectedState) {
      filtered = filtered.filter((c) => c.State === selectedState);
    }
    return filtered;
  }, [searchTerm, selectedState, colleges]);

  const totalPages = Math.max(1, Math.ceil(filteredColleges.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedColleges = filteredColleges.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedState("");
    setCurrentPage(1);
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
              <li className="font-semibold text-[#0f172a]">Medical</li>
            </ol>
          </nav>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5">
              <span className="eyebrow">MBBS, BDS, Nursing &amp; AYUSH</span>
              <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-[#0f172a]">
                Medical colleges in{" "}
                <span className="headline-italic">India.</span>
              </h1>
              <p className="max-w-[600px] text-[15px] text-[#475569]">
                Showing{" "}
                <span className="font-mono-num font-semibold text-[#0f172a]">
                  {filteredColleges.length.toLocaleString("en-IN")}
                </span>{" "}
                medical, nursing, pharmacy, dental, and AYUSH records from the BSCC
                eligible list.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/neet-2026" variant="secondary" size="md">
                NEET 2026 guide
              </Button>
              <Button href="/counselling" variant="primary" size="md">
                Book free call
                <ArrowRightIcon size={14} />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="sticky top-[64px] z-20 border-b border-[#e2e8f0] bg-white py-4">
        <Container>
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
            <div className="relative md:col-span-7">
              <SearchIcon
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]"
              />
              <Input
                type="search"
                aria-label="Search medical colleges"
                placeholder="Search medical college name or code..."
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
                  setCurrentPage(1);
                }}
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
              <Button
                variant="subtle"
                fullWidth
                onClick={clearFilters}
                disabled={!searchTerm && !selectedState}
              >
                Clear
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#f8fafc] py-10 sm:py-12">
        <Container>
          {loading ? (
            <CollegeGridSkeleton count={9} />
          ) : paginatedColleges.length === 0 ? (
            <div className="rounded-[6px] border border-[#e2e8f0] bg-white p-12 text-center">
              <p className="text-[15px] text-[#475569]">
                No medical colleges matched your search.
              </p>
              <Button href="/colleges?stream=Medical" variant="primary" className="mt-5">
                Browse full directory
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedColleges.map((college) => (
                <CollegeCard
                  key={college.id || college.slug}
                  college={{ ...college, bsccEligible: true }}
                  href={`/bihar-college/${college.slug}`}
                  headingAs="h2"
                />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              <Button
                variant="secondary"
                size="md"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
              >
                <ChevronLeftIcon size={15} /> Previous
              </Button>
              <span className="inline-flex min-h-[44px] items-center border border-[#e2e8f0] bg-white px-4 font-mono-num text-[13px] font-semibold text-[#0f172a]">
                Page {safePage} / {totalPages}
              </span>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
              >
                Next <ChevronRightIcon size={15} />
              </Button>
            </nav>
          )}
        </Container>
      </section>
    </div>
  );
}
