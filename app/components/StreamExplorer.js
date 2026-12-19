"use client";

import { useState, useId, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import { Button, Badge } from "./ui";
import { ArrowRightIcon, MapPinIcon } from "./ui/Icons";

export default function StreamExplorer({ streamPanels = [] }) {
  const baseId = useId();
  const [activeKey, setActiveKey] = useState(streamPanels[0]?.key || "");
  const tabRefs = useRef([]);
  const barRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const activeIndex = Math.max(
    0,
    streamPanels.findIndex((p) => p.key === activeKey)
  );
  const activePanel = streamPanels[activeIndex] || streamPanels[0];

  const updateUnderline = useCallback(() => {
    const btn = tabRefs.current[activeIndex];
    const bar = barRef.current;
    if (!btn || !bar) return;
    setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
  }, [activeIndex]);

  useEffect(() => {
    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    return () => window.removeEventListener("resize", updateUnderline);
  }, [updateUnderline, streamPanels.length]);

  const handleKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % streamPanels.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + streamPanels.length) % streamPanels.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = streamPanels.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = streamPanels[nextIdx];
    setActiveKey(target.key);
    tabRefs.current[nextIdx]?.focus();
  };

  if (!streamPanels.length || !activePanel) return null;

  return (
    <div className="space-y-6">
      {/* Underline Tab Bar */}
      <div
        ref={barRef}
        role="tablist"
        aria-label="Academic streams"
        className="relative flex gap-1 overflow-x-auto no-scrollbar border-b border-[#e2e8f0]"
      >
        {streamPanels.map((panel, idx) => {
          const isSelected = panel.key === activePanel.key;
          return (
            <button
              key={panel.key}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${panel.key}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${panel.key}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveKey(panel.key)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`min-h-[44px] shrink-0 px-3.5 sm:px-4 py-2.5 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-[160ms] flex items-center gap-2 ${
                isSelected
                  ? "text-[#1d4ed8]"
                  : "text-[#475569] hover:text-[#0f172a]"
              }`}
            >
              <span>{panel.name}</span>
              <span className="font-mono-num text-[11px] font-medium text-[#64748b]">
                {panel.count.toLocaleString("en-IN")}
              </span>
            </button>
          );
        })}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 h-[2px] bg-[#1d4ed8] transition-[transform,width] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(${indicator.left}px)`,
            width: indicator.width,
            opacity: indicator.ready ? 1 : 0,
          }}
        />
      </div>

      {/* Split Tabbed Showcase: left stream list, right large detail panel */}
      <div
        key={activePanel.key}
        id={`${baseId}-panel-${activePanel.key}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activePanel.key}`}
        className="animate-tab-in grid grid-cols-1 gap-0 border border-[#e2e8f0] bg-white lg:grid-cols-12"
      >
        {/* Left Stream Option Rail (desktop) */}
        <div className="hidden lg:flex lg:col-span-4 lg:flex-col border-r border-[#e2e8f0] bg-[#f8fafc] divide-y divide-[#e2e8f0]">
          {streamPanels.map((panel) => {
            const isSelected = panel.key === activePanel.key;
            return (
              <button
                key={panel.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveKey(panel.key)}
                className={`flex min-h-[56px] w-full items-center justify-between px-5 py-3.5 text-left cursor-pointer transition-colors duration-[160ms] border-l-[3px] ${
                  isSelected
                    ? "border-l-[#1d4ed8] bg-white text-[#0f172a]"
                    : "border-l-transparent text-[#475569] hover:bg-white hover:text-[#0f172a]"
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold truncate">
                    {panel.name}
                  </span>
                  <span className="block text-[11.5px] text-[#64748b] truncate">
                    {panel.exams.split(",").slice(0, 2).join(",")}
                  </span>
                </span>
                <span className="font-mono-num shrink-0 pl-3 text-[12.5px] font-semibold text-[#0f172a]">
                  {panel.count.toLocaleString("en-IN")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-[#e2e8f0] pb-5">
              <div className="space-y-2 min-w-0">
                <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1d4ed8]">
                  Stream · {activePanel.code}
                </span>
                <h3 className="font-display text-[24px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#0f172a]">
                  {activePanel.name}
                </h3>
                <p className="max-w-[560px] text-[14.5px] leading-[1.6] text-[#475569]">
                  {activePanel.summary}
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p className="font-mono-num text-[28px] font-semibold leading-none text-[#0f172a]">
                  {activePanel.count.toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-[12px] text-[#475569]">
                  indexed institutions
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-[13.5px]">
              <div className="border-l-2 border-[#0f172a] pl-3.5">
                <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                  Main entrance exams
                </p>
                <p className="mt-1 font-medium text-[#0f172a]">
                  {activePanel.exams}
                </p>
              </div>
              <div className="border-l-2 border-[#e2e8f0] pl-3.5">
                <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                  {activePanel.feeRangeLabel ? "Listed UG annual fee range" : "Ownership coverage"}
                </p>
                <p className="mt-1 font-mono-num font-medium text-[#0f172a]">
                  {activePanel.feeRangeLabel || "Government, aided & private"}
                </p>
              </div>
            </div>

            {/* Numbered What-to-Check List (01 / 02 / 03) */}
            <div>
              <p className="mb-3 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                What to check before applying
              </p>
              <ol className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
                {(activePanel.checks || []).map((check, i) => (
                  <li key={check} className="flex items-start gap-4 py-3 text-[13.5px]">
                    <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8] shrink-0 pt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[#0f172a]">{check}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Sample Real Records */}
            {activePanel.colleges?.length > 0 && (
              <div>
                <p className="mb-2.5 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                  Sample records in directory
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activePanel.colleges.slice(0, 2).map((college) => {
                    const formatted = formatCollegeName(college.name);
                    const code = resolveDisplayCode(
                      formatted.code,
                      college.bsccCode,
                      college.aisheCode
                    );
                    return (
                      <Link
                        key={college.id || college.slug}
                        href={`/colleges/${college.slug}`}
                        className="group flex flex-col justify-between rounded-[6px] border border-[#e2e8f0] bg-[#f8fafc] p-3.5 transition-colors hover:border-[#0f172a] min-w-0"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {code && (
                              <span className="font-mono-num text-[10.5px] font-medium text-[#475569]">
                                CODE: {code}
                              </span>
                            )}
                            {college.bsccEligible && (
                              <Badge tone="amber" className="px-2 py-0.5 text-[10.5px]">
                                BSCC Eligible
                              </Badge>
                            )}
                          </div>
                          <p
                            title={formatted.name}
                            className="mt-1.5 text-[13.5px] font-semibold leading-[1.35] text-[#0f172a] group-hover:text-[#1d4ed8] break-words line-clamp-2"
                          >
                            {formatted.name}
                          </p>
                        </div>
                        <p className="mt-2.5 flex items-center gap-1 text-[12px] text-[#475569] min-w-0">
                          <MapPinIcon size={12} className="shrink-0" />
                          <span className="truncate">
                            {college.city ? `${college.city}, ` : ""}
                            {college.state}
                          </span>
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              href={`/colleges?stream=${encodeURIComponent(activePanel.name)}`}
              variant="primary"
              size="md"
            >
              Browse {activePanel.name} colleges
              <ArrowRightIcon size={15} />
            </Button>
            <Button
              href={`/counselling?stream=${encodeURIComponent(activePanel.name)}`}
              variant="secondary"
              size="md"
            >
              Ask a counsellor
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
