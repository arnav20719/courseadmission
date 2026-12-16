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
          : "divide-[#e4e4e4] border-y border-[#e4e4e4]"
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
              className={`flex w-full items-center justify-between gap-4 py-5 px-1 text-left min-h-[56px] cursor-pointer transition-colors duration-150 ${
                isDark
                  ? "text-white hover:text-[#7cc4ff]"
                  : "text-[#011845] hover:text-[#004ce5]"
              }`}
            >
              <span className="flex items-start gap-4">
                <span
                  className={`font-[var(--font-mono)] text-[12px] font-semibold pt-1 shrink-0 ${
                    isDark ? "text-[#7cc4ff]" : "text-[#004ce5]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] sm:text-[17px] font-semibold leading-[1.4]">
                  {item.question || item.q}
                </span>
              </span>
              <span
                className={`shrink-0 flex h-8 w-8 items-center justify-center border transition-colors ${
                  isDark
                    ? "border-white/25 text-white"
                    : isOpen
                    ? "border-[#004ce5] bg-[#004ce5] text-white"
                    : "border-[#e4e4e4] text-[#011845]"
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
                  className={`pb-5 pl-9 pr-4 text-[14px] sm:text-[15px] leading-[1.65] ${
                    isDark ? "text-white/75" : "text-[#52525c]"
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
