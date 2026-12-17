"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STREAMS } from "@/lib/site";
import { Button, Chip } from "./ui";
import { SearchIcon, ArrowRightIcon } from "./ui/Icons";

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
    <div className="space-y-4">
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#cbc3b3] bg-white p-2 shadow-[0_8px_24px_rgba(8,46,43,0.06)]"
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
          <div className="relative sm:col-span-5">
            <SearchIcon
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#62706e]"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search college or city..."
              aria-label="Search college or city"
              className="h-[44px] w-full rounded-lg bg-[#faf7f2] pl-9 pr-3 text-[14px] text-[#162120] placeholder:text-[#62706e] focus:outline-none focus:ring-2 focus:ring-[#0f5c56]/20"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              aria-label="Select stream"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="h-[44px] w-full rounded-lg bg-[#faf7f2] px-3 text-[14px] text-[#162120] focus:outline-none focus:ring-2 focus:ring-[#0f5c56]/20 cursor-pointer"
            >
              <option value="">All Streams</option>
              {STREAMS.map((st) => (
                <option key={st.key} value={st.name}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <select
              aria-label="Select state"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="h-[44px] w-full rounded-lg bg-[#faf7f2] px-3 text-[14px] text-[#162120] focus:outline-none focus:ring-2 focus:ring-[#0f5c56]/20 cursor-pointer"
            >
              <option value="">All States</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" variant="primary" size="md" fullWidth>
              Search
            </Button>
          </div>
        </div>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[12.5px] font-medium text-[#62706e]">
          Popular:
        </span>
        <Chip href="/engineering">Engineering</Chip>
        <Chip href="/medical">Medical</Chip>
        <Chip href="/bihar-credit-card">Bihar Credit Card</Chip>
        <Chip href="/compare">Compare Colleges</Chip>
        <Chip href="/counselling">
          Get free counselling <ArrowRightIcon size={12} />
        </Chip>
      </div>
    </div>
  );
}
