"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

export default function Carousel({
  children,
  label = "Carousel",
  itemClassName = "w-[86%] sm:w-[48%] lg:w-[32%]",
  className = "",
}) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateControls = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateControls();
    window.addEventListener("resize", updateControls);
    return () => window.removeEventListener("resize", updateControls);
  }, [updateControls]);

  const scrollByDir = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const items = Array.isArray(children) ? children : [children];

  return (
    <div className={`relative ${className}`} role="region" aria-label={label}>
      <div className="mb-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByDir(-1)}
          disabled={!canPrev}
          aria-label="Previous slide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cbc3b3] bg-white text-[#162120] cursor-pointer transition-colors hover:border-[#0f5c56] hover:text-[#0f5c56] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeftIcon size={18} />
        </button>
        <button
          type="button"
          onClick={() => scrollByDir(1)}
          disabled={!canNext}
          aria-label="Next slide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cbc3b3] bg-white text-[#162120] cursor-pointer transition-colors hover:border-[#0f5c56] hover:text-[#0f5c56] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRightIcon size={18} />
        </button>
      </div>

      <div
        ref={trackRef}
        onScroll={updateControls}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
      >
        {items.map((child, idx) => (
          <div key={idx} className={`shrink-0 snap-start ${itemClassName}`}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
