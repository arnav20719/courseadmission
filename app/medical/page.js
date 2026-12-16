"use client";

import { useState, useEffect, useMemo } from "react";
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
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "../components/ui/Icons";

const ITEMS_PER_PAGE = 20;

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
      filtered = filtered.filter((c) =>
        c["College Name"]?.toLowerCase().includes(q)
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
      <section className="subpage-hero-navy pt-14 pb-16 sm:pt-20 sm:pb-24 text-center text-white">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7cc4ff]">
            &lt; MBBS, BDS &amp; Healthcare · 2026 &gt;
          </p>
          <h1 className="mx-auto mt-4 max-w-[780px] font-[var(--font-display)] text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.025em]">
            Medical Colleges in India
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] text-[15px] sm:text-[17px] text-white/85">
            Discover {filteredColleges.length} medical, nursing, pharmacy,
            dental, and AYUSH colleges eligible for Bihar Student Credit Card &amp; admissions support.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href="/counselling" variant="primary" size="lg">
              Free Counseling
            </Button>
            <Button href="/neet-2026" variant="light" size="lg">
              NEET 2026 Guide
            </Button>
          </div>
        </Container>
      </section>

      <Container className="-mt-10 relative z-10">
        <div className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-y-0 sm:divide-x divide-[#e4e4e4] border border-[#e4e4e4] bg-white">
          {[
            { title: "AIIMS & Govt Seats", desc: "Top public medical colleges admitted through NEET UG." },
            { title: "Allied Healthcare", desc: "Includes BDS, BAMS, B.Sc Nursing, and Pharmacy programs." },
            { title: "Cutoff & Counselling", desc: "Free support for state quota and All India counseling." },
          ].map((item) => (
            <div key={item.title} className="p-6 text-left">
              <h2 className="font-[var(--font-display)] text-[18px] font-semibold text-[#011845]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-[13px] text-[#52525c]">{item.desc}</p>
            </div>
          ))}
        </div>
      </Container>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mb-8 grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-7">
              <SearchIcon
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#616161]"
              />
              <Input
                type="text"
                aria-label="Search medical colleges"
                placeholder="Search medical colleges by name..."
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

          {loading ? (
            <CollegeGridSkeleton count={9} />
          ) : paginatedColleges.length === 0 ? (
            <div className="border border-[#e4e4e4] bg-[#fafaf9] p-12 text-center">
              <p className="text-[15px] text-[#52525c]">
                No medical colleges matched your search.
              </p>
              <Button href="/colleges" variant="primary" className="mt-5">
                Browse All Colleges
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedColleges.map((college) => (
                <Link
                  key={college.id || college.slug}
                  href={`/bihar-college/${college.slug}`}
                  className="group flex flex-col justify-between border border-[#e4e4e4] bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#004ce5]"
                >
                  <div>
                    <Badge tone="success">
                      <BuildingIcon size={12} />
                      {college["Institute Type"] || "Medical"}
                    </Badge>
                    <h3 className="mt-4 font-[var(--font-display)] text-[19px] font-semibold text-[#011845] group-hover:text-[#004ce5] transition-colors">
                      {college["College Name"]}
                    </h3>
                    <p className="mt-3 flex items-center gap-2 text-[13px] text-[#52525c]">
                      <MapPinIcon size={14} className="shrink-0 text-[#004ce5]" />
                      <span>
                        {college["District Name"] ? `${college["District Name"]}, ` : ""}
                        {college.State || "India"}
                      </span>
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#e4e4e4] pt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#011845] group-hover:text-[#004ce5]">
                    <span>View Details</span>
                    <ArrowRightIcon size={14} />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="min-h-[44px]"
              >
                <ChevronLeftIcon size={15} /> Previous
              </Button>
              <span className="inline-flex min-h-[44px] items-center bg-[#011845] px-5 text-[13px] font-semibold text-white">
                Page {safePage} of {totalPages}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="min-h-[44px]"
              >
                Next <ChevronRightIcon size={15} />
              </Button>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
