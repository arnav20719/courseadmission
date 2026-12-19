"use client";

import { useState, useId } from "react";
import { PlusIcon, MinusIcon } from "./Icons";

export default function Accordion({
  items = [],
  defaultOpenIndex = 0,
  allowMultiple = false,
  tone = "light",
  className = "",
}) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState(
    defaultOpenIndex !== null && defaultOpenIndex >= 0 ? [defaultOpenIndex] : []
  );

  const toggle = (idx) => {
    setOpenIndices((prev) => {
      const exists = prev.includes(idx);
      if (allowMultiple) {
        return exists ? prev.filter((i) => i !== idx) : [...prev, idx];
      }
      return exists ? [] : [idx];
    });
  };

  const isDark = tone === "dark";

  return (
    <div
      className={`divide-y ${
        isDark
          ? "divide-white/15 border-y border-white/15"
          : "divide-[#e2e8f0] border-y border-[#e2e8f0]"
      } ${className}`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        const btnId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={idx}>
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
              className={`flex w-full min-h-[56px] items-center justify-between gap-4 py-5 px-1 text-left cursor-pointer transition-colors duration-[160ms] ${
                isDark
                  ? "text-white hover:text-[#93c5fd]"
                  : "text-[#0f172a] hover:text-[#1d4ed8]"
              }`}
            >
              <span className="flex items-start gap-4">
                <span
                  className={`font-mono-num text-[12px] font-semibold pt-1 shrink-0 ${
                    isDark ? "text-[#3b82f6]" : "text-[#1d4ed8]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.4]">
                  {item.question || item.q}
                </span>
              </span>
              <span
                className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-[6px] border transition-colors duration-[160ms] ${
                  isDark
                    ? "border-white/25 text-white"
                    : isOpen
                    ? "border-[#1d4ed8] bg-[#1d4ed8] text-white"
                    : "border-[#cbd5e1] text-[#0f172a]"
                }`}
              >
                {isOpen ? <MinusIcon size={15} /> : <PlusIcon size={15} />}
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              data-open={isOpen ? "true" : "false"}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <div
                  className={`pb-5 pl-9 pr-4 text-[14.5px] leading-[1.65] ${
                    isDark ? "text-[#cbd5e1]" : "text-[#475569]"
                  }`}
                >
                  {item.answer || item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
