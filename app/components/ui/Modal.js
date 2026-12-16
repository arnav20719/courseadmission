"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidth = "max-w-[460px]",
  children,
}) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKey);

    // Move focus gently inside dialog for keyboard accessibility
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#011845]/70 backdrop-blur-[2px] p-4"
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
        className={`animate-modal-in relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-white border border-[#e4e4e4] border-t-4 border-t-[#004ce5] shadow-[0_12px_36px_rgba(1,24,69,0.22)] focus:outline-none`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center border border-[#e4e4e4] bg-white text-[#011845] cursor-pointer transition-colors hover:border-[#011845] hover:bg-[#f5f5f5]"
        >
          <CloseIcon size={18} />
        </button>

        <div className="p-6 sm:p-8">
          {(title || subtitle) && (
            <div className="mb-6 pr-10">
              {title && (
                <h2 className="font-[var(--font-display)] text-[22px] sm:text-[24px] font-semibold leading-[1.2] text-[#011845]">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-1.5 text-[14px] text-[#52525c]">{subtitle}</p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
