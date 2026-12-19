"use client";

import { useState, useId, useRef, useEffect, useCallback } from "react";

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
  const listRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const activeId = value !== undefined ? value : internalId;
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[activeIndex] || items[0];

  const updateIndicator = useCallback(() => {
    const activeBtn = tabRefs.current[activeIndex];
    const listEl = listRef.current;
    if (!activeBtn || !listEl) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeIndex]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator, items.length]);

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
        ref={listRef}
        role="tablist"
        aria-label={label}
        className="relative flex gap-1 overflow-x-auto no-scrollbar border-b border-[#e2e8f0]"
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
              className={`min-h-[44px] shrink-0 px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-[160ms] ${
                isSelected
                  ? "text-[#1d4ed8]"
                  : "text-[#475569] hover:text-[#0f172a]"
              }`}
            >
              {item.label}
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
