"use client";

import Link from "next/link";
import { SITE } from "@/lib/site";
import { PhoneIcon, ArrowUpRightIcon, WhatsAppIcon } from "./ui/Icons";

export default function StickyCallBar() {
  return (
    <div
      role="region"
      aria-label="Admissions quick contact bar"
      className="fixed bottom-0 inset-x-0 z-40 h-[48px] bg-[#082e2b] text-white border-t border-white/15"
    >
      <div className="mx-auto flex h-full w-full max-w-[1240px] items-center justify-between sm:justify-center gap-3 px-4 text-[12.5px] sm:text-[13.5px]">
        <span className="hidden md:inline text-white/85">
          Need help shortlisting colleges for 2026?
        </span>
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-center">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#fcd34d] hover:text-white whitespace-nowrap transition-colors"
          >
            <PhoneIcon size={14} />
            <span className="sm:hidden">Call Now</span>
            <span className="hidden sm:inline">{SITE.phone}</span>
          </a>
          <span className="hidden sm:inline text-white/35">·</span>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex sm:hidden items-center gap-1.5 font-semibold text-[#86efac] hover:text-white whitespace-nowrap transition-colors"
          >
            <WhatsAppIcon size={15} />
            WhatsApp
          </a>
          <Link
            href="/counselling"
            className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 text-white hover:text-[#fcd34d] whitespace-nowrap transition-colors"
          >
            Free Counselling
            <ArrowUpRightIcon size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
