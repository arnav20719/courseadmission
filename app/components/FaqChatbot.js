"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import {
  CloseIcon,
  SendIcon,
  WhatsAppIcon,
  SparkIcon,
  ArrowRightIcon,
  MapPinIcon,
  ChevronDownIcon,
} from "./ui/Icons";

const QUICK_PROMPTS = [
  { label: "B.Tech Bihar", query: "Best B.Tech engineering colleges in Bihar under BSCC" },
  { label: "Govt Medical", query: "Government medical MBBS colleges in Delhi" },
  { label: "BCA Patna", query: "BCA computer application colleges in Patna" },
  { label: "BSCC Docs", query: "Documents required for Bihar Credit Card" },
];

export default function FaqChatbot({
  isOpen: controlledOpen,
  onClose,
  hideLauncher = false,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const closeChat = useCallback(() => {
    if (onClose) onClose();
    else setInternalOpen(false);
  }, [onClose]);

  const [hasInitialized, setHasInitialized] = useState(false);
  const [showFinder, setShowFinder] = useState(true);
  const [states, setStates] = useState([]);
  const [finder, setFinder] = useState({
    stream: "Engineering",
    state: "Bihar",
    marks: "",
    bsccOnly: true,
  });
  const [messages, setMessages] = useState([]);
  const [expandedCardKey, setExpandedCardKey] = useState(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const initializeAdvisor = useCallback(() => {
    if (hasInitialized) return;
    setHasInitialized(true);
    setLoading(true);

    fetch("/api/ai-advisor")
      .then((res) => res.json())
      .then((data) => {
        if (data?.stats?.states) {
          setStates(data.stats.states);
        }
        setMessages([
          {
            role: "assistant",
            isToolIntro: true,
            content:
              data?.greeting ||
              "Hi. Search indexed Indian colleges by stream, state, marks, or BSCC eligibility.",
            subHint:
              data?.promptHint ||
              "Pick a stream and state below, or type a city and course query.",
          },
        ]);
      })
      .catch(() => {
        setMessages([
          {
            role: "assistant",
            isToolIntro: true,
            content:
              "Ask about any stream, state, entrance exam, or Bihar Student Credit Card eligible college.",
          },
        ]);
      })
      .finally(() => setLoading(false));
  }, [hasInitialized]);

  useEffect(() => {
    if (isOpen && !hasInitialized) {
      const raf = requestAnimationFrame(() => initializeAdvisor());
      return () => cancelAnimationFrame(raf);
    }
  }, [isOpen, hasInitialized, initializeAdvisor]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeChat]);

  const sendMessage = async (overrideText) => {
    const query = (typeof overrideText === "string" ? overrideText : input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: query }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          message: query,
          profile: { bsccOnly: false },
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Try asking about a stream and state (e.g. 'Engineering colleges in Bihar under BSCC').",
          colleges: Array.isArray(data?.colleges) ? data.colleges : [],
          showWhatsapp: !data?.colleges?.length && !data?.faqMatched,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Unable to fetch college matches right now. You can message our counsellor on WhatsApp below.",
          showWhatsapp: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const runQuickFinder = async (e) => {
    e.preventDefault();
    if (loading) return;

    const summaryLabel = `${finder.stream || "All Streams"} in ${
      finder.state || "All India"
    }${finder.marks ? ` (${finder.marks}% marks)` : ""}${
      finder.bsccOnly ? " · BSCC Eligible" : ""
    }`;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: `Suggest colleges: ${summaryLabel}` },
    ]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "profile",
          profile: {
            ...finder,
            limit: 5,
          },
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data?.summary || "Matching colleges for your profile:",
          colleges: Array.isArray(data?.colleges) ? data.colleges : [],
        },
      ]);
      setShowFinder(false);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Could not load suggestions right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen && hideLauncher) return null;

  return (
    <>
      {!isOpen && !hideLauncher && (
        <button
          type="button"
          onClick={() => {
            setInternalOpen(true);
            initializeAdvisor();
          }}
          aria-label="Open AI College Finder"
          className="fixed bottom-6 right-6 z-[70] inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#0f172a] bg-[#0f172a] px-4 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(15,23,42,0.16)] cursor-pointer hover:bg-[#1e293b]"
        >
          <SparkIcon size={15} className="text-[#3b82f6]" />
          <span>AI College Finder</span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-label="CourseAdmission AI College Finder"
          className="animate-slide-up fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-4 sm:right-6 z-[105] flex w-[calc(100vw-32px)] max-w-[420px] h-[min(600px,calc(100vh-96px))] flex-col overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.18)]"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-[#0f172a] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <SparkIcon size={16} className="shrink-0 text-[#3b82f6]" />
              <div className="min-w-0">
                <strong className="block font-display text-[14.5px] font-bold truncate">
                  AI College Finder
                </strong>
                <p className="font-mono-num text-[11px] text-[#cbd5e1]">
                  AISHE &amp; BSCC Dataset Search
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/help-center"
                onClick={closeChat}
                className="rounded-[6px] border border-white/25 px-2.5 py-1.5 text-[11.5px] font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Full View
              </Link>
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-white/25 text-white cursor-pointer hover:bg-white/10"
              >
                <CloseIcon size={15} />
              </button>
            </div>
          </div>

          {/* Collapsible Mini-Form */}
          <div className="shrink-0 border-b border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5">
            <button
              type="button"
              aria-expanded={showFinder}
              onClick={() => setShowFinder((v) => !v)}
              className="flex w-full min-h-[32px] items-center justify-between text-[12.5px] font-semibold text-[#0f172a] cursor-pointer"
            >
              <span>Quick Filter Form</span>
              <ChevronDownIcon
                size={14}
                className={`transition-transform duration-[160ms] ${
                  showFinder ? "rotate-180" : ""
                }`}
              />
            </button>

            {showFinder && (
              <form onSubmit={runQuickFinder} className="mt-2.5 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="Select stream"
                    value={finder.stream}
                    onChange={(e) => setFinder({ ...finder, stream: e.target.value })}
                    className="h-[40px] rounded-[6px] border border-[#cbd5e1] bg-white px-2.5 text-[12.5px] text-[#0f172a]"
                  >
                    <option value="">All Streams</option>
                    {STREAMS.map((st) => (
                      <option key={st.key} value={st.name}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Select state"
                    value={finder.state}
                    onChange={(e) => setFinder({ ...finder, state: e.target.value })}
                    className="h-[40px] rounded-[6px] border border-[#cbd5e1] bg-white px-2.5 text-[12.5px] text-[#0f172a]"
                  >
                    <option value="">All India</option>
                    {(states.length
                      ? states
                      : ["Bihar", "Uttar Pradesh", "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu"]
                    ).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label="12th percentage marks"
                    placeholder="12th % (e.g. 75)"
                    value={finder.marks}
                    onChange={(e) => setFinder({ ...finder, marks: e.target.value })}
                    className="h-[40px] w-[120px] rounded-[6px] border border-[#cbd5e1] bg-white px-2.5 text-[12.5px] text-[#0f172a] placeholder:text-[#64748b]"
                  />
                  <label className="flex flex-1 items-center gap-1.5 text-[12px] font-medium text-[#0f172a] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={finder.bsccOnly}
                      onChange={(e) =>
                        setFinder({ ...finder, bsccOnly: e.target.checked })
                      }
                      className="h-4 w-4 accent-[#1d4ed8]"
                    />
                    <span>BSCC Only</span>
                  </label>
                  <button
                    type="submit"
                    disabled={loading}
                    className="h-[40px] rounded-[6px] bg-[#1d4ed8] px-3.5 text-[12.5px] font-semibold text-white cursor-pointer hover:bg-[#1e40af] whitespace-nowrap"
                  >
                    Find
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-white p-3.5 space-y-3">
            {messages.map((msg, idx) => (
              <div key={idx} className="space-y-2">
                <div
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-[6px] px-3.5 py-2.5 text-[13px] leading-[1.55] whitespace-pre-line break-words ${
                      msg.role === "user"
                        ? "bg-[#0f172a] text-white"
                        : "bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a]"
                    }`}
                  >
                    {msg.content}
                    {msg.subHint && (
                      <p className="mt-1.5 text-[12px] text-[#475569]">{msg.subHint}</p>
                    )}
                  </div>
                </div>

                {Array.isArray(msg.colleges) && msg.colleges.length > 0 && (
                  <div className="space-y-2">
                    {msg.colleges.map((c) => {
                      const cardKey = `${idx}-${c.slug}`;
                      const isExpanded = expandedCardKey === cardKey;
                      const formatted = formatCollegeName(c.name);
                      const displayCode = resolveDisplayCode(
                        formatted.code,
                        c.bsccCode,
                        c.aisheCode
                      );
                      return (
                        <div
                          key={cardKey}
                          className="rounded-[6px] border border-[#e2e8f0] bg-white p-3 text-[12.5px]"
                        >
                          <div className="min-w-0">
                            {displayCode && (
                              <span className="font-mono-num text-[10.5px] font-medium text-[#475569]">
                                CODE: {displayCode}
                              </span>
                            )}
                            <p
                              title={formatted.name}
                              className="mt-0.5 font-semibold text-[#0f172a] leading-[1.35] break-words line-clamp-2"
                            >
                              {formatted.name}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#475569]">
                              <MapPinIcon size={12} className="shrink-0 text-[#475569]" />
                              <span className="truncate">
                                {c.city ? `${c.city}, ` : ""}
                                {c.state} · {c.type}
                                {c.bsccEligible ? " · BSCC" : ""}
                              </span>
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#e2e8f0] pt-2">
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedCardKey(isExpanded ? null : cardKey)
                              }
                              className="text-[11.5px] font-semibold text-[#0f172a] hover:text-[#1d4ed8] cursor-pointer"
                            >
                              {isExpanded ? "Hide details" : "Quick details"}
                            </button>
                            <Link
                              href={c.detailUrl}
                              onClick={closeChat}
                              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1d4ed8] hover:underline"
                            >
                              View details <ArrowRightIcon size={11} />
                            </Link>
                          </div>

                          {isExpanded && (
                            <div className="mt-2 space-y-1 rounded-[6px] bg-[#f8fafc] border border-[#e2e8f0] p-2.5 text-[11.5px] text-[#475569]">
                              {c.affiliatingUniversity && (
                                <p>
                                  <strong className="text-[#0f172a]">University:</strong>{" "}
                                  {formatCollegeName(c.affiliatingUniversity).name}
                                </p>
                              )}
                              {c.naacGrade && (
                                <p>
                                  <strong className="text-[#0f172a]">NAAC:</strong>{" "}
                                  <span className="font-mono-num">
                                    {c.naacGrade}
                                    {c.naacCgpa ? ` (${c.naacCgpa})` : ""}
                                  </span>
                                </p>
                              )}
                              {c.fees_ug_inr && (
                                <p>
                                  <strong className="text-[#0f172a]">Fees:</strong>{" "}
                                  <span className="font-mono-num">
                                    ₹{c.fees_ug_inr.toLocaleString("en-IN")}/yr
                                  </span>
                                </p>
                              )}
                              {c.email && (
                                <p className="break-all">
                                  <strong className="text-[#0f172a]">Email:</strong> {c.email}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    <Link
                      href="/help-center"
                      onClick={closeChat}
                      className="inline-flex items-center gap-1 px-1 text-[12px] font-semibold text-[#1d4ed8] hover:underline"
                    >
                      Open full AI Help Center →
                    </Link>
                  </div>
                )}

                {msg.role === "assistant" && msg.showWhatsapp && (
                  <div className="flex justify-start">
                    <a
                      href={`${SITE.whatsapp}?text=${encodeURIComponent(
                        "Hello, I need help shortlisting a college"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-[6px] bg-[#166534] px-3.5 text-[12px] font-semibold text-white hover:bg-[#14532d] transition-colors"
                    >
                      <WhatsAppIcon size={15} />
                      Chat on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-[6px] border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5 text-[12.5px] text-[#0f172a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8] animate-pulse" />
                  <span>Searching records...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex shrink-0 gap-1.5 overflow-x-auto no-scrollbar border-t border-[#e2e8f0] bg-[#f8fafc] px-3 py-2">
            {QUICK_PROMPTS.map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => sendMessage(btn.query)}
                className="shrink-0 min-h-[32px] rounded-[6px] border border-[#cbd5e1] bg-white px-2.5 text-[11px] font-semibold text-[#0f172a] cursor-pointer hover:border-[#1d4ed8] hover:text-[#1d4ed8] transition-colors"
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex shrink-0 items-center gap-2 border-t border-[#e2e8f0] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask by course, city, marks, or BSCC..."
              aria-label="Ask AI College Finder"
              className="flex-1 min-h-[44px] rounded-[6px] border border-[#cbd5e1] px-3 text-[13.5px] text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send message"
              className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[6px] bg-[#1d4ed8] text-white cursor-pointer hover:bg-[#1e40af] disabled:bg-[#cbd5e1]"
            >
              <SendIcon size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
