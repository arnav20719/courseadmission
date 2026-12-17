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
    <div className="bg-[#faf7f2]">
      <section className="teal-band-bg pt-14 pb-16 sm:pt-18 sm:pb-20 text-center text-white">
        <Container>
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#fcd34d]">
            MBBS, BDS &amp; Healthcare · 2026
          </p>
          <h1 className="mx-auto mt-3 max-w-[780px] font-[var(--font-display)] text-[clamp(2.15rem,4.3vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
            Medical colleges in India.
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] text-[15px] sm:text-[17px] text-white/90">
            Discover {filteredColleges.length} medical, nursing, pharmacy,
            dental, and AYUSH colleges eligible for Bihar Student Credit Card &amp; admissions support.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href="/counselling" variant="accent" size="lg">
              Free Counselling
            </Button>
            <Button href="/neet-2026" variant="light" size="lg">
              NEET 2026 Guide
            </Button>
          </div>
        </Container>
      </section>

      <Container className="-mt-8 relative z-10">
        <div className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-y-0 sm:divide-x divide-[#e3ddd1] rounded-xl border border-[#e3ddd1] bg-white shadow-[0_8px_24px_rgba(8,46,43,0.06)]">
          {[
            { title: "AIIMS & Govt Seats", desc: "Top public medical colleges admitted through NEET UG." },
            { title: "Allied Healthcare", desc: "Includes BDS, BAMS, B.Sc Nursing, and Pharmacy programs." },
            { title: "Cutoff & Counselling", desc: "Free support for state quota and All India counseling." },
          ].map((item) => (
            <div key={item.title} className="p-6 text-left">
              <h2 className="font-[var(--font-display)] text-[18px] font-semibold text-[#162120]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#4b5856]">{item.desc}</p>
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
            <div className="rounded-xl border border-[#e3ddd1] bg-white p-12 text-center">
              <p className="text-[15px] text-[#4b5856]">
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
                  className="group flex flex-col justify-between rounded-xl border border-[#e3ddd1] bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#0f5c56]"
                >
                  <div>
                    <Badge tone="success">
                      <BuildingIcon size={12} />
                      {college["Institute Type"] || "Medical"}
                    </Badge>
                    <h3 className="mt-4 font-[var(--font-display)] text-[19px] font-semibold text-[#162120] group-hover:text-[#0f5c56] transition-colors">
                      {college["College Name"]}
                    </h3>
                    <p className="mt-3 flex items-center gap-2 text-[13px] text-[#4b5856]">
                      <MapPinIcon size={14} className="shrink-0 text-[#0f5c56]" />
                      <span>
                        {college["District Name"] ? `${college["District Name"]}, ` : ""}
                        {college.State || "India"}
                      </span>
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#e3ddd1] pt-4 text-[13px] font-semibold text-[#0f5c56]">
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
              <span className="inline-flex min-h-[44px] items-center rounded-lg bg-[#082e2b] px-5 text-[13px] font-semibold text-white">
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
