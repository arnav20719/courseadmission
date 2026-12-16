"use client";

import { useState, useRef, useEffect } from "react";
import { faqData } from "@/app/data/faqData";
import { MessageIcon, CloseIcon, SendIcon, WhatsAppIcon } from "./ui/Icons";

const QUICK_REPLIES = [
  { text: "Bihar Credit Card", query: "Bihar Credit Card" },
  { text: "Engineering", query: "Engineering colleges" },
  { text: "Medical", query: "Medical colleges" },
  { text: "MBA", query: "MBA details" },
  { text: "Minimum Fees", query: "Minimum fees" },
  { text: "NEET 2026", query: "NEET 2026" },
];

export default function FaqChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! Ask me about colleges, courses, fees, Bihar Credit Card, NEET, JEE, or CAT.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const findAnswer = (question) => {
    const lowerQuestion = question.toLowerCase();
    let bestMatch = null;
    let highestScore = 0;

    const allFaqs = [
      ...(faqData.biharCreditCard || []),
      ...(faqData.colleges || []),
      ...(faqData.courses || []),
      ...(faqData.exams || []),
      ...(faqData.general || []),
    ];

    for (const faq of allFaqs) {
      let score = 0;
      for (const keyword of faq.keywords) {
        if (lowerQuestion.includes(keyword)) {
          score += 10;
        }
      }
      if (score > highestScore) {
        highestScore = score;
        bestMatch = faq;
      }
    }

    if (bestMatch && highestScore > 0) {
      return { type: "answer", content: bestMatch.answer };
    }

    return {
      type: "noanswer",
      content:
        "I couldn't find a direct answer. Use the WhatsApp button below to chat with our counselor directly.",
    };
  };

  const sendMessage = (overrideText) => {
    const query = (typeof overrideText === "string" ? overrideText : input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: query }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const result = findAnswer(query);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.content, type: result.type },
      ]);
      setLoading(false);
    }, 280);
  };

  return (
    <>
      {/* Launcher — positioned cleanly above the 48px StickyCallBar */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Admission Assistant chat"
          className="fixed bottom-[64px] right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-[#004ce5] text-white shadow-[0_8px_24px_rgba(1,24,69,0.22)] cursor-pointer transition-transform duration-150 hover:scale-105 hover:bg-[#003bb3]"
        >
          <MessageIcon size={20} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Admission Assistant"
          className="animate-slide-up fixed bottom-[60px] right-3 sm:right-4 z-[105] flex w-[calc(100vw-24px)] max-w-[390px] h-[min(560px,calc(100vh-140px))] flex-col border border-[#011845] bg-white shadow-[0_12px_36px_rgba(1,24,69,0.24)]"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-[#011845] px-4 py-3 text-white">
            <div>
              <strong className="block font-[var(--font-display)] text-[15px] font-semibold">
                Admission Assistant
              </strong>
              <p className="text-[11px] text-[#7cc4ff]">
                RG Arnav Edu · Always Free
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white cursor-pointer hover:bg-white/10"
            >
              <CloseIcon size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-[#fafaf9] p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div key={idx}>
                <div
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-[13px] sm:text-[14px] leading-[1.5] whitespace-pre-line break-words ${
                      msg.role === "user"
                        ? "bg-[#004ce5] text-white"
                        : "bg-white border border-[#e4e4e4] text-[#121212]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>

                {msg.role === "assistant" && msg.type === "noanswer" && (
                  <div className="mt-2.5 flex justify-start">
                    <a
                      href="https://wa.me/918809976942?text=Hello%2C%20I%20need%20help%20with%20college%20admission"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 bg-[#16a34a] px-4 text-[12px] font-semibold text-white hover:bg-[#15803d] transition-colors"
                    >
                      <WhatsAppIcon size={16} />
                      Chat with Counselor on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex gap-1.5 border border-[#e4e4e4] bg-white px-4 py-3 text-[#004ce5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#004ce5] animate-pulse-dot" />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#004ce5] animate-pulse-dot"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#004ce5] animate-pulse-dot"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Buttons */}
          <div className="flex shrink-0 gap-1.5 overflow-x-auto no-scrollbar border-t border-[#e4e4e4] bg-white px-3 py-2.5">
            {QUICK_REPLIES.map((btn) => (
              <button
                key={btn.text}
                type="button"
                onClick={() => sendMessage(btn.query)}
                className="shrink-0 min-h-[34px] border border-[#c8daff] bg-[#e9f1ff] px-3 text-[11px] font-semibold text-[#003092] cursor-pointer hover:bg-[#004ce5] hover:border-[#004ce5] hover:text-white transition-colors"
              >
                {btn.text}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex shrink-0 items-center gap-2 border-t border-[#e4e4e4] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about colleges, exams..."
              aria-label="Ask a question"
              className="flex-1 min-h-[42px] border border-[#d1d5dc] px-3 text-[14px] text-[#121212] placeholder:text-[#73737c] focus:border-[#004ce5] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send message"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center bg-[#004ce5] text-white cursor-pointer hover:bg-[#003bb3] disabled:bg-[#d1d5dc]"
            >
              <SendIcon size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
