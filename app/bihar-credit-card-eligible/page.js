"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import {
  Container,
  Badge,
  Button,
  Input,
  Select,
  TableSkeleton,
} from "../components/ui";
import { SearchIcon, ArrowRightIcon } from "../components/ui/Icons";

export default function BiharCreditCardEligiblePage() {
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(true);
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetch("/api/colleges?state=Bihar&limit=2000")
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
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        String(c.aisheCode || "").toLowerCase().includes(q)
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
      <section className="bg-[#0f172a] py-12 text-white border-b border-white/10">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#cbd5e1]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/bihar-credit-card" className="hover:text-white">
                  BSCC
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-semibold">Bihar Institutions</li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] text-white">
            Bihar institutions directory.
          </h1>
          <p className="mt-2 text-[14.5px] text-[#cbd5e1]">
            Showing{" "}
            <span className="font-mono-num font-semibold text-white">
              {filteredColleges.length.toLocaleString("en-IN")}
            </span>{" "}
            listed colleges in Bihar (first 2,000 loaded from directory API).
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container>
          <div className="mb-6 grid grid-cols-1 gap-2.5 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <SearchIcon
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]"
              />
              <Input
                type="search"
                aria-label="Search college"
                placeholder="Search college or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="md:col-span-3">
              <Select
                aria-label="Filter by district"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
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
                aria-label="Filter by ownership type"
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
            <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="bg-[#0f172a] text-white font-mono-num text-[11px] uppercase tracking-[0.08em]">
                    <th className="p-3.5 w-16">#</th>
                    <th className="p-3.5 w-28">Code</th>
                    <th className="p-3.5">College Name</th>
                    <th className="p-3.5 w-40">District</th>
                    <th className="p-3.5 w-32">Type</th>
                    <th className="p-3.5 w-28 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {filteredColleges.map((college, idx) => {
                    const formatted = formatCollegeName(college.name);
                    const code = resolveDisplayCode(
                      formatted.code,
                      college.bsccCode,
                      college.aisheCode
                    );
                    const isGov = String(college.type || "").toLowerCase().includes("gov");
                    return (
                      <tr key={college.id} className="hover:bg-[#f8fafc]">
                        <td className="p-3.5 font-mono-num text-[12px] text-[#64748b]">
                          {idx + 1}
                        </td>
                        <td className="p-3.5 font-mono-num text-[12px] text-[#475569]">
                          {code || "—"}
                        </td>
                        <td className="p-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              title={formatted.name}
                              className="font-semibold text-[#0f172a] break-words line-clamp-1"
                            >
                              {formatted.name}
                            </span>
                            {college.bsccEligible && (
                              <Badge tone="amber">BSCC Eligible</Badge>
                            )}
                          </div>
                        </td>
                        <td className="p-3.5 text-[#475569]">
                          {college.city || "—"}
                        </td>
                        <td className="p-3.5">
                          <Badge tone={isGov ? "success" : "neutral"}>
                            {college.type}
                          </Badge>
                        </td>
                        <td className="p-3.5 text-right">
                          <Link
                            href={`/colleges/${college.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#1d4ed8] hover:underline whitespace-nowrap"
                          >
                            View <ArrowRightIcon size={12} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredColleges.length === 0 && (
                <p className="p-10 text-center text-[14px] text-[#475569]">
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
