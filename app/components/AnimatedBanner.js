"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./ui/Icons";

const MESSAGES = [
  {
    text: "2026 Admissions Open — Get Free Shortlisting Across 1,200+ Colleges",
    href: "/counselling",
    cta: "Book Now",
  },
  {
    text: "Bihar Student Credit Card: Up to ₹4 Lakh Education Loan Support",
    href: "/bihar-credit-card",
    cta: "Check Eligibility",
  },
  {
    text: "Entrance Exams 2026: JEE Main, NEET UG, CAT & BITSAT Guides Live",
    href: "/exams",
    cta: "Explore Guides",
  },
];

export default function AnimatedBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const current = MESSAGES[currentIndex];

  return (
    <div className="w-full bg-[#011845] text-white border-b border-white/10">
      <div className="mx-auto flex min-h-[38px] w-full max-w-[1440px] items-center justify-center gap-3 px-4 py-1.5 text-center text-[11px] sm:text-[12px] font-medium">
        <span
          key={currentIndex}
          className="animate-banner-in inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5"
        >
          <span className="h-1.5 w-1.5 shrink-0 bg-[#06b6d4]" aria-hidden="true" />
          <span className="text-white/95">{current.text}</span>
          <Link
            href={current.href}
            className="inline-flex items-center gap-1 font-semibold text-[#7cc4ff] underline underline-offset-4 hover:text-white transition-colors"
          >
            {current.cta}
            <ArrowRightIcon size={12} />
          </Link>
        </span>
      </div>
    </div>
  );
}
