"use client";

import { useState, useId, useRef } from "react";

export default function Tabs({
  items = [],
  defaultId,
  value,
  onChange,
  label = "Tabs",
  className = "",
}) {
  const baseId = useId();
  const [internalId, setInternalId] = useState(
    defaultId || items[0]?.id || ""
  );
  const tabRefs = useRef([]);

  const activeId = value !== undefined ? value : internalId;
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[activeIndex] || items[0];

  const selectTab = (id) => {
    if (value === undefined) setInternalId(id);
    onChange?.(id);
  };

  const handleKeyDown = (e, idx) => {
    if (!items.length) return;
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % items.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + items.length) % items.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = items.length - 1;
    if (nextIdx === null) return;

    e.preventDefault();
    const target = items[nextIdx];
    selectTab(target.id);
    tabRefs.current[nextIdx]?.focus();
  };

  if (!items.length) return null;

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="flex gap-2 overflow-x-auto no-scrollbar border-b border-[#e3ddd1] pb-3"
      >
        {items.map((item, idx) => {
          const isSelected = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "border-[#0f5c56] bg-[#0f5c56] text-white"
                  : "border-[#e3ddd1] bg-white text-[#4b5856] hover:border-[#0f5c56] hover:text-[#162120]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          key={activeItem.id}
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          tabIndex={0}
          className="pt-6 animate-tab-in focus:outline-none"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
