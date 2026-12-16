"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Container,
  Badge,
  Button,
  Input,
  Select,
  TableSkeleton,
} from "../components/ui";
import { ChevronLeftIcon, SearchIcon, ArrowRightIcon } from "../components/ui/Icons";

export default function BiharCreditCardEligiblePage() {
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(true);
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetch("/api/colleges")
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data.colleges || [];
        const biharColleges = list.filter((college) => college.state === "Bihar");
        setColleges(biharColleges);
        const uniqueDistricts = [...new Set(biharColleges.map((c) => c.city).filter(Boolean))];
        setDistricts(uniqueDistricts.sort());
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
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedDistrict) {
      filtered = filtered.filter((c) => c.city === selectedDistrict);
    }
    if (selectedType) {
      filtered = filtered.filter((c) => c.type === selectedType);
    }
    return filtered;
  }, [searchTerm, selectedDistrict, selectedType, colleges]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDistrict("");
    setSelectedType("");
  };

  return (
    <div className="bg-white">
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-12 sm:py-16">
        <Container>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
            <ChevronLeftIcon size={15} /> Back to Home
          </Link>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.12] text-[#011845]">
            Bihar Student Credit Card — Eligible Colleges
          </h1>
          <p className="mt-2 text-[15px] text-[#52525c]">
            Showing <strong className="text-[#011845]">{filteredColleges.length}</strong> colleges
            eligible for education loan support up to ₹4 lakhs.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-12">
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
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
              >
                <option value="">All Districts</option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </Select>
            </div>
            <div className="md:col-span-2">
              <Select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="">All Types</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </Select>
            </div>
            <div className="md:col-span-2">
              <Button variant="subtle" fullWidth onClick={clearFilters}>
                Clear
              </Button>
            </div>
          </div>

          {loading ? (
            <TableSkeleton rows={8} />
          ) : (
            <div className="overflow-x-auto border border-[#e4e4e4]">
              <table className="w-full min-w-[640px] border-collapse bg-white text-left text-[14px]">
                <thead>
                  <tr className="bg-[#011845] text-white text-[12px] uppercase tracking-[0.06em]">
                    <th className="p-3.5 w-14">#</th>
                    <th className="p-3.5">College Name</th>
                    <th className="p-3.5">District</th>
                    <th className="p-3.5">Type</th>
                    <th className="p-3.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e4e4]">
                  {filteredColleges.map((college, idx) => (
                    <tr key={college.id} className="hover:bg-[#fafaf9]">
                      <td className="p-3.5 font-[var(--font-mono)] text-[12px] text-[#616161]">
                        {idx + 1}
                      </td>
                      <td className="p-3.5 font-semibold text-[#011845]">
                        {college.name}
                      </td>
                      <td className="p-3.5 text-[#52525c]">
                        {college.city || "N/A"}
                      </td>
                      <td className="p-3.5">
                        <Badge
                          tone={college.type === "Government" ? "success" : "warning"}
                        >
                          {college.type}
                        </Badge>
                      </td>
                      <td className="p-3.5">
                        <a
                          href={`/colleges/${college.slug}`}
                          className="inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#004ce5] hover:underline"
                        >
                          View Details <ArrowRightIcon size={13} />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredColleges.length === 0 && (
                <p className="p-10 text-center text-[14px] text-[#52525c]">
                  No colleges found.
                </p>
              )}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
