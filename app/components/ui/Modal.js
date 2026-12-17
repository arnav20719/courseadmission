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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#082e2b]/65 backdrop-blur-[3px] p-4"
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
        className={`animate-modal-in relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl bg-[#faf7f2] border border-[#e3ddd1] border-t-4 border-t-[#0f5c56] shadow-[0_20px_48px_rgba(8,46,43,0.22)] focus:outline-none`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e3ddd1] bg-white text-[#162120] cursor-pointer transition-colors hover:border-[#0f5c56] hover:bg-[#e4f2ef]"
        >
          <CloseIcon size={18} />
        </button>

        <div className="p-6 sm:p-8">
          {(title || subtitle) && (
            <div className="mb-5 pr-10">
              {title && (
                <h2 className="font-[var(--font-display)] text-[22px] sm:text-[24px] font-semibold leading-[1.2] text-[#162120]">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4b5856]">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
