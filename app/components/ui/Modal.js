"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidth = "max-w-[480px]",
  children,
}) {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onCloseRef.current?.();
    };
    window.addEventListener("keydown", handleKey);

    const panel = panelRef.current;
    if (panel && !panel.contains(document.activeElement)) {
      panel.focus({ preventScroll: true });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f172a]/60 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Dialog"}
        onClick={(e) => e.stopPropagation()}
        className={`animate-modal-in relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-[6px] bg-white border border-[#cbd5e1] shadow-[0_12px_32px_rgba(15,23,42,0.16)] focus:outline-none`}
      >
        <div className="flex items-start justify-between gap-4 bg-[#0f172a] px-6 py-4 text-white">
          <div className="min-w-0">
            {title && (
              <h2 className="font-display text-[19px] sm:text-[20px] font-bold leading-[1.2] text-white">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-[13px] leading-[1.45] text-[#cbd5e1]">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-white/25 text-white cursor-pointer transition-colors hover:bg-white/10"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
