"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import {
  MessageIcon,
  CloseIcon,
  SendIcon,
  WhatsAppIcon,
  SparkIcon,
  ArrowRightIcon,
  MapPinIcon,
  ChevronDownIcon,
} from "./ui/Icons";

const QUICK_PROMPTS = [
  { label: "B.Tech in Bihar (BSCC)", query: "Best B.Tech engineering colleges in Bihar under BSCC" },
  { label: "Govt Medical in Delhi", query: "Government medical MBBS colleges in Delhi" },
  { label: "BCA in Patna", query: "BCA computer application colleges in Patna" },
  { label: "BSCC Documents", query: "Documents required for Bihar Credit Card" },
];

export default function FaqChatbot() {
  const [isOpen, setIsOpen] = useState(false);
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

  // Trigger automatic AI-tool first response as soon as student visits/opens the chatbot
  const handleOpenChatbot = () => {
    setIsOpen(true);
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
              "Hi! I'm your CourseAdmission AI Advisor. Fill in your quick details below or ask me to suggest verified colleges across India.",
            subHint:
              data?.promptHint ||
              "Pick your stream & state or type marks/city to get instant matched colleges.",
          },
        ]);
      })
      .catch(() => {
        setMessages([
          {
            role: "assistant",
            isToolIntro: true,
            content:
              "Hi! I'm your CourseAdmission AI Advisor. Fill in your details below or ask about any stream, state, fees, or Bihar Student Credit Card colleges.",
          },
        ]);
      })
      .finally(() => setLoading(false));
  };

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
            "Unable to fetch college matches right now. You can chat directly with our counsellor on WhatsApp below.",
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

    setMessages((prev) => [...prev, { role: "user", content: `Suggest colleges: ${summaryLabel}` }]);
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
          content: data?.summary || "Here are matching colleges for your profile:",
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

  return (
    <>
      {/* Animated "Small Dance" Chatbot Launcher above StickyCallBar */}
      {!isOpen && (
        <div className="fixed bottom-[64px] right-4 z-[60] flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleOpenChatbot}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#fcd34d] bg-[#082e2b] px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-[0_10px_26px_rgba(8,46,43,0.22)] cursor-pointer hover:bg-[#0f5c56] transition-colors"
          >
            <SparkIcon size={13} className="text-[#fcd34d]" />
            <span>AI College Finder</span>
          </button>

          <button
            type="button"
            onClick={handleOpenChatbot}
            aria-label="Open AI Admission Assistant"
            className="animate-bot-dance relative flex h-13 w-13 items-center justify-center rounded-full bg-[#0f5c56] text-white shadow-[0_10px_26px_rgba(8,46,43,0.28)] cursor-pointer border-2 border-[#fcd34d] hover:bg-[#0b4641] transition-colors"
          >
            <MessageIcon size={22} />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#d97706] ring-2 ring-[#faf7f2]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>
          </button>
        </div>
      )}

      {/* AI Help Center Chatbot Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="CourseAdmission AI Advisor"
          className="animate-slide-up fixed bottom-[58px] right-3 sm:right-4 z-[105] flex w-[calc(100vw-24px)] max-w-[410px] h-[min(600px,calc(100vh-110px))] flex-col overflow-hidden rounded-2xl border border-[#e3ddd1] bg-white shadow-[0_20px_48px_rgba(8,46,43,0.24)]"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-[#082e2b] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f5c56] text-[#fcd34d]">
                <SparkIcon size={16} />
              </span>
              <div>
                <strong className="block font-[var(--font-display)] text-[15px] font-semibold">
                  AI College Advisor
                </strong>
                <p className="text-[11px] text-[#fcd34d]">
                  Free Instant Matching · Help Center
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Link
                href="/help-center"
                onClick={() => setIsOpen(false)}
                className="rounded-md border border-white/25 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Full View
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 text-white cursor-pointer hover:bg-white/10"
              >
                <CloseIcon size={15} />
              </button>
            </div>
          </div>

          {/* Collapsible Inline Student Details Mini-Form */}
          <div className="shrink-0 border-b border-[#e3ddd1] bg-[#f3ede2]/70 px-3.5 py-2.5">
            <button
              type="button"
              onClick={() => setShowFinder((v) => !v)}
              className="flex w-full items-center justify-between text-[12.5px] font-semibold text-[#082e2b] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <SparkIcon size={13} className="text-[#0f5c56]" />
                Quick College Details Form
              </span>
              <ChevronDownIcon
                size={14}
                className={`transition-transform ${showFinder ? "rotate-180" : ""}`}
              />
            </button>

            {showFinder && (
              <form onSubmit={runQuickFinder} className="mt-2.5 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="Select stream"
                    value={finder.stream}
                    onChange={(e) => setFinder({ ...finder, stream: e.target.value })}
                    className="h-[36px] rounded-lg border border-[#cbc3b3] bg-white px-2.5 text-[12.5px] text-[#162120]"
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
                    className="h-[36px] rounded-lg border border-[#cbc3b3] bg-white px-2.5 text-[12.5px] text-[#162120]"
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
                    placeholder="12th % (e.g. 75%)"
                    value={finder.marks}
                    onChange={(e) => setFinder({ ...finder, marks: e.target.value })}
                    className="h-[36px] w-[115px] rounded-lg border border-[#cbc3b3] bg-white px-2.5 text-[12.5px] text-[#162120] placeholder:text-[#62706e]"
                  />
                  <label className="flex flex-1 items-center gap-1.5 text-[11.5px] font-medium text-[#162120] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={finder.bsccOnly}
                      onChange={(e) =>
                        setFinder({ ...finder, bsccOnly: e.target.checked })
                      }
                      className="h-3.5 w-3.5 accent-[#0f5c56]"
                    />
                    <span>BSCC Loan</span>
                  </label>
                  <button
                    type="submit"
                    disabled={loading}
                    className="h-[36px] rounded-lg bg-[#0f5c56] px-3 text-[12px] font-semibold text-white cursor-pointer hover:bg-[#0b4641] whitespace-nowrap"
                  >
                    Suggest
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-[#faf7f2] p-3.5 space-y-3">
            {messages.map((msg, idx) => (
              <div key={idx} className="space-y-2">
                <div
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13px] leading-[1.5] whitespace-pre-line break-words ${
                      msg.role === "user"
                        ? "bg-[#0f5c56] text-white"
                        : "bg-white border border-[#e3ddd1] text-[#162120]"
                    }`}
                  >
                    {msg.content}
                    {msg.subHint && (
                      <p className="mt-1.5 text-[12px] text-[#4b5856]">{msg.subHint}</p>
                    )}
                  </div>
                </div>

                {/* Real Recommended College Cards Inside Chat */}
                {Array.isArray(msg.colleges) && msg.colleges.length > 0 && (
                  <div className="space-y-2 pl-1">
                    {msg.colleges.map((c) => {
                      const cardKey = `${idx}-${c.slug}`;
                      const isExpanded = expandedCardKey === cardKey;
                      return (
                        <div
                          key={cardKey}
                          className="rounded-xl border border-[#b7ddd6] bg-white p-3 text-[12.5px] shadow-[0_2px_8px_rgba(8,46,43,0.04)]"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-[#162120] leading-[1.3]">
                                {c.name}
                              </p>
                              <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#4b5856]">
                                <MapPinIcon size={12} className="shrink-0 text-[#0f5c56]" />
                                {c.city ? `${c.city}, ` : ""}
                                {c.state} · {c.type}
                                {c.bsccEligible ? " · BSCC" : ""}
                              </p>
                            </div>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#e3ddd1] pt-2">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedCardKey(isExpanded ? null : cardKey)
                              }
                              className="text-[11.5px] font-semibold text-[#0f5c56] hover:underline cursor-pointer"
                            >
                              {isExpanded ? "Hide details" : "Quick details"}
                            </button>
                            <Link
                              href={c.detailUrl}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#d97706] hover:underline"
                            >
                              Open page <ArrowRightIcon size={11} />
                            </Link>
                          </div>

                          {isExpanded && (
                            <div className="mt-2 space-y-1 rounded-lg bg-[#faf7f2] p-2.5 text-[11.5px] text-[#4b5856]">
                              {c.aisheCode && (
                                <p>
                                  <strong className="text-[#162120]">Code:</strong> {c.aisheCode}
                                  {c.bsccCode ? ` / BSCC ${c.bsccCode}` : ""}
                                </p>
                              )}
                              {c.affiliatingUniversity && (
                                <p>
                                  <strong className="text-[#162120]">University:</strong>{" "}
                                  {c.affiliatingUniversity}
                                </p>
                              )}
                              {c.naacGrade && (
                                <p>
                                  <strong className="text-[#162120]">NAAC:</strong> Grade{" "}
                                  {c.naacGrade}
                                  {c.naacCgpa ? ` (${c.naacCgpa} CGPA)` : ""}
                                </p>
                              )}
                              {c.fees_ug_inr && (
                                <p>
                                  <strong className="text-[#162120]">Est. Fees:</strong> ₹
                                  {c.fees_ug_inr.toLocaleString()}/year
                                </p>
                              )}
                              {c.email && (
                                <p className="break-all">
                                  <strong className="text-[#162120]">Email:</strong> {c.email}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    <Link
                      href="/help-center"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-1 px-1 text-[12px] font-semibold text-[#0f5c56] hover:underline"
                    >
                      Open full AI Help Center for more filters &amp; shortlist →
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
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#16a34a] px-3.5 text-[12px] font-semibold text-white hover:bg-[#15803d] transition-colors"
                    >
                      <WhatsAppIcon size={15} />
                      Chat with Counsellor on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-[#e3ddd1] bg-white px-3.5 py-2.5 text-[12.5px] text-[#0f5c56]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0f5c56] animate-pulse" />
                  <span>Finding verified colleges...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex shrink-0 gap-1.5 overflow-x-auto no-scrollbar border-t border-[#e3ddd1] bg-white px-3 py-2">
            {QUICK_PROMPTS.map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => sendMessage(btn.query)}
                className="shrink-0 min-h-[32px] rounded-full border border-[#b7ddd6] bg-[#e4f2ef] px-3 text-[11px] font-semibold text-[#0b4641] cursor-pointer hover:bg-[#0f5c56] hover:border-[#0f5c56] hover:text-white transition-colors"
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
            className="flex shrink-0 items-center gap-2 border-t border-[#e3ddd1] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask by course, city, marks, or BSCC..."
              aria-label="Ask AI Advisor"
              className="flex-1 min-h-[40px] rounded-lg border border-[#cbc3b3] px-3 text-[13.5px] text-[#162120] placeholder:text-[#62706e] focus:border-[#0f5c56] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send message"
              className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-lg bg-[#0f5c56] text-white cursor-pointer hover:bg-[#0b4641] disabled:bg-[#cbc3b3]"
            >
              <SendIcon size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
