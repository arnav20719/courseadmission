"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STREAMS } from "@/lib/site";
import { SearchIcon, ChevronDownIcon } from "./ui/Icons";

export default function HeroSearch({ states = [] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [stream, setStream] = useState("");
  const [state, setState] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (stream) params.set("stream", stream);
    if (state) params.set("state", state);
    const qs = params.toString();
    router.push(qs ? `/colleges?${qs}` : "/colleges");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row sm:items-stretch overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#e2e8f0]"
      role="search"
      aria-label="Search colleges"
    >
      <div className="relative flex-1 min-w-0">
        <SearchIcon
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search college or city..."
          aria-label="Search college or city"
          className="block h-[48px] w-full bg-white pl-10 pr-3 py-0 text-[14px] leading-[48px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none focus:bg-[#f8fafc]"
        />
      </div>

      <div className="relative sm:w-[162px] shrink-0 overflow-hidden">
        <select
          aria-label="All Streams"
          value={stream}
          onChange={(e) => setStream(e.target.value)}
          className="block h-[48px] w-full appearance-none bg-white pl-3.5 pr-9 py-0 text-[13.5px] font-medium leading-normal text-[#0f172a] focus:outline-none focus:bg-[#f8fafc] cursor-pointer"
        >
          <option value="">All Streams</option>
          {STREAMS.map((st) => (
            <option key={st.key} value={st.name}>
              {st.name}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#475569]"
        />
      </div>

      <div className="relative sm:w-[152px] shrink-0 overflow-hidden">
        <select
          aria-label="All States"
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="block h-[48px] w-full appearance-none bg-white pl-3.5 pr-9 py-0 text-[13.5px] font-medium leading-normal text-[#0f172a] focus:outline-none focus:bg-[#f8fafc] cursor-pointer"
        >
          <option value="">All States</option>
          {states.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#475569]"
        />
      </div>

      <button
        type="submit"
        className="h-[48px] shrink-0 bg-[#1d4ed8] px-6 text-[14px] font-semibold text-white cursor-pointer transition-colors duration-[160ms] hover:bg-[#1e40af]"
      >
        Search
      </button>
    </form>
  );
}
