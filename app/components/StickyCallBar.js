"use client";

import Link from "next/link";
import { PhoneIcon, ArrowUpRightIcon } from "./ui/Icons";

export default function StickyCallBar() {
  return (
    <div
      role="region"
      aria-label="Admissions callback bar"
      className="fixed bottom-0 inset-x-0 z-40 h-[48px] bg-[#011a53] text-white border-t border-white/10"
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-center gap-3 px-4 text-[12px] sm:text-[13px] md:text-[14px]">
        <span className="hidden md:inline text-white/85">
          Need help choosing the right college for 2026?
        </span>
        <span className="md:hidden text-white/85 truncate">
          Free 2026 Counselling:
        </span>
        <a
          href="tel:+918809976942"
          className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#7cc4ff] whitespace-nowrap transition-colors"
        >
          <PhoneIcon size={14} className="hidden sm:inline" />
          +91-8809976942
        </a>
        <span className="hidden sm:inline text-white/40">or</span>
        <Link
          href="/counselling"
          className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 text-white hover:text-[#7cc4ff] whitespace-nowrap transition-colors"
        >
          Request a Call
          <ArrowUpRightIcon size={14} />
        </Link>
      </div>
    </div>
  );
}
