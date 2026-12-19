"use client";

import { useState, useEffect, useRef } from "react";
import { SITE } from "@/lib/site";
import FaqChatbot from "./FaqChatbot";
import {
  MessageIcon,
  CloseIcon,
  PhoneIcon,
  WhatsAppIcon,
  SparkIcon,
  ArrowRightIcon,
} from "./ui/Icons";

export default function HelpLauncher() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [hasOpenedChat, setHasOpenedChat] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const openAiFinder = () => {
    setMenuOpen(false);
    setHasOpenedChat(true);
    setChatOpen(true);
  };

  return (
    <div ref={rootRef}>
      {/* Single bottom-right help launcher */}
      {!chatOpen && (
        <div className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-6 z-[70] flex flex-col items-end gap-2.5">
          {menuOpen && (
            <div
              role="menu"
              aria-label="Admission help options"
              className="animate-slide-up w-[290px] overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.16)]"
            >
              <div className="flex items-center justify-between bg-[#0f172a] px-4 py-3 text-white">
                <div>
                  <p className="font-display text-[14px] font-bold leading-tight">
                    Admission Desk
                  </p>
                  <p className="font-mono-num mt-0.5 text-[11px] text-[#cbd5e1]">
                    {SITE.hours}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close help menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-white/20 text-white cursor-pointer hover:bg-white/10"
                >
                  <CloseIcon size={14} />
                </button>
              </div>

              <div className="divide-y divide-[#e2e8f0]">
                <a
                  role="menuitem"
                  href={SITE.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[54px] items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#f8fafc]"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <PhoneIcon size={16} className="shrink-0 text-[#0f172a]" />
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-semibold text-[#0f172a]">
                        Call a counsellor
                      </span>
                      <span className="block font-mono-num text-[12px] text-[#475569]">
                        {SITE.phone}
                      </span>
                    </span>
                  </span>
                  <ArrowRightIcon size={14} className="shrink-0 text-[#475569]" />
                </a>

                <a
                  role="menuitem"
                  href={`${SITE.whatsapp}?text=${encodeURIComponent(
                    "Hello, I need help with college admission."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[54px] items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#f8fafc]"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <WhatsAppIcon size={16} className="shrink-0 text-[#166534]" />
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-semibold text-[#0f172a]">
                        WhatsApp
                      </span>
                      <span className="block text-[12px] text-[#475569]">
                        Message admissions desk
                      </span>
                    </span>
                  </span>
                  <ArrowRightIcon size={14} className="shrink-0 text-[#475569]" />
                </a>

                <button
                  type="button"
                  role="menuitem"
                  onClick={openAiFinder}
                  className="flex w-full min-h-[54px] items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer transition-colors hover:bg-[#eff6ff]"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <SparkIcon size={16} className="shrink-0 text-[#1d4ed8]" />
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-semibold text-[#0f172a]">
                        Ask the AI college finder
                      </span>
                      <span className="block text-[12px] text-[#475569]">
                        Filter by stream, state &amp; BSCC
                      </span>
                    </span>
                  </span>
                  <ArrowRightIcon size={14} className="shrink-0 text-[#1d4ed8]" />
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#0f172a] bg-[#0f172a] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(15,23,42,0.16)] cursor-pointer transition-colors duration-[160ms] hover:bg-[#1e293b]"
          >
            {menuOpen ? (
              <CloseIcon size={16} />
            ) : (
              <MessageIcon size={16} className="text-[#3b82f6]" />
            )}
            <span>Need admission help?</span>
          </button>
        </div>
      )}

      {/* Existing AI Advisor drawer logic, mounted lazily on first open */}
      {hasOpenedChat && (
        <FaqChatbot
          isOpen={chatOpen}
          onClose={() => setChatOpen(false)}
          hideLauncher
        />
      )}
    </div>
  );
}
