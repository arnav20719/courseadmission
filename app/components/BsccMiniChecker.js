"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import { SearchIcon, ArrowRightIcon } from "./ui/Icons";

export default function BsccMiniChecker({
  initialSamples = [],
  totalBscc = 0,
}) {
  const [rows, setRows] = useState(initialSamples);
  const [loadedAll, setLoadedAll] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stateFilter, setStateFilter] = useState("Bihar");
  const [districtFilter, setDistrictFilter] = useState("");
  const [query, setQuery] = useState("");

  const ensureLoaded = async () => {
    if (loadedAll || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/bihar-eligible-colleges");
      const data = await res.json();
      if (Array.isArray(data)) {
        setRows(data);
        setLoadedAll(true);
      }
    } catch {
      // keep initial samples
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ensureLoaded();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const states = useMemo(() => {
    return [...new Set(rows.map((r) => r.State).filter(Boolean))].sort();
  }, [rows]);

  const districts = useMemo(() => {
    const base = stateFilter ? rows.filter((r) => r.State === stateFilter) : rows;
    return [
      ...new Set(
        base.map((r) => r["District Name"]).filter((d) => d && d !== "—")
      ),
    ].sort();
  }, [rows, stateFilter]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (stateFilter && r.State !== stateFilter) return false;
      if (districtFilter && r["District Name"] !== districtFilter) return false;
      if (q) {
        const name = String(r["College Name"] || "").toLowerCase();
        const code = String(r.collegeCode || "").toLowerCase();
        const dist = String(r["District Name"] || "").toLowerCase();
        if (!name.includes(q) && !code.includes(q) && !dist.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [rows, stateFilter, districtFilter, query]);

  const previewRows = matches.slice(0, 4);

  return (
    <div className="overflow-hidden rounded-[6px] border border-white/15 bg-[#1e293b]/70">
      {/* Tool Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1120] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[#3b82f6] shrink-0" aria-hidden="true" />
          <span className="font-mono-num text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#e2e8f0] truncate">
            BSCC Eligibility Checker
          </span>
        </div>
        <span className="font-mono-num text-[11.5px] font-semibold text-[#93c5fd] shrink-0">
          {(loadedAll ? matches.length : totalBscc).toLocaleString("en-IN")}{" "}
          {loadedAll ? (matches.length === 1 ? "match" : "matches") : "indexed"}
        </span>
      </div>

      {/* Controls */}
      <div className="p-4 space-y-3 border-b border-white/10">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bscc-mini-state"
              className="mb-1 block font-mono-num text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#cbd5e1]"
            >
              State
            </label>
            <select
              id="bscc-mini-state"
              value={stateFilter}
              onFocus={ensureLoaded}
              onChange={(e) => {
                setStateFilter(e.target.value);
                setDistrictFilter("");
              }}
              className="h-[44px] w-full rounded-[6px] border border-white/20 bg-[#0f172a] px-3 text-[13.5px] text-white focus:border-[#3b82f6] focus:outline-none cursor-pointer"
            >
              <option value="">All States</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="bscc-mini-district"
              className="mb-1 block font-mono-num text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#cbd5e1]"
            >
              District
            </label>
            <select
              id="bscc-mini-district"
              value={districtFilter}
              onFocus={ensureLoaded}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="h-[44px] w-full rounded-[6px] border border-white/20 bg-[#0f172a] px-3 text-[13.5px] text-white focus:border-[#3b82f6] focus:outline-none cursor-pointer"
            >
              <option value="">All Districts ({districts.length})</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="bscc-mini-query"
            className="mb-1 block font-mono-num text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#cbd5e1]"
          >
            College name or code
          </label>
          <div className="relative">
            <SearchIcon
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]"
            />
            <input
              id="bscc-mini-query"
              type="search"
              value={query}
              onFocus={ensureLoaded}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Gaya College, 1045, Patna..."
              className="h-[44px] w-full rounded-[6px] border border-white/20 bg-[#0f172a] pl-9 pr-3 text-[13.5px] text-white placeholder:text-[#94a3b8] focus:border-[#3b82f6] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="divide-y divide-white/10 bg-[#0f172a]/70">
        {loading && !loadedAll ? (
          <div className="p-4 text-[13px] text-[#cbd5e1]">
            Loading BSCC portal directory...
          </div>
        ) : previewRows.length === 0 ? (
          <div className="p-5 text-[13px] text-[#cbd5e1]">
            No matching institutions found for that filter. Try clearing the district or search text.
          </div>
        ) : (
          previewRows.map((row) => {
            const formatted = formatCollegeName(row["College Name"]);
            const code = resolveDisplayCode(formatted.code, row.collegeCode);
            const acc = row["Accreditation Type"];
            return (
              <Link
                key={row.slug || row.id}
                href={`/bihar-college/${row.slug}`}
                className="group flex items-start justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-white/5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-[6px] border border-[#d97706]/70 bg-[#d97706]/20 px-2 py-0.5 text-[10.5px] font-semibold text-[#fcd34d]">
                      BSCC Eligible
                    </span>
                    {code && (
                      <span className="font-mono-num text-[10.5px] text-[#94a3b8]">
                        CODE: {code}
                      </span>
                    )}
                    {acc && (
                      <span className="font-mono-num text-[10.5px] text-[#93c5fd]">
                        {acc}
                      </span>
                    )}
                  </div>
                  <p
                    title={formatted.name}
                    className="mt-1.5 text-[13.5px] font-semibold leading-snug text-white group-hover:text-[#93c5fd] break-words line-clamp-1"
                  >
                    {formatted.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#cbd5e1] truncate">
                    {[row["District Name"], row.State]
                      .filter((v) => v && v !== "—")
                      .join(", ")}
                    {row["Institute Type"] ? ` · ${row["Institute Type"]}` : ""}
                  </p>
                </div>
                <ArrowRightIcon
                  size={14}
                  className="mt-2 shrink-0 text-[#94a3b8] group-hover:text-white transition-colors"
                />
              </Link>
            );
          })
        )}
      </div>

      {/* Footer Action */}
      <div className="flex items-center justify-between border-t border-white/10 bg-[#0b1120] px-4 py-3">
        <span className="text-[11.5px] text-[#94a3b8]">
          MNSSBY eligible-institution list
        </span>
        <Link
          href="/bihar-credit-card"
          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#93c5fd] hover:text-white transition-colors"
        >
          Open full directory <ArrowRightIcon size={13} />
        </Link>
      </div>
    </div>
  );
}
