"use client";

import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./ui/Icons";

export default function WhatsAppChat() {
  return (
    <a
      href={`${SITE.whatsapp}?text=${encodeURIComponent("Hello, I need help with college admission")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[122px] right-4 z-[60] hidden sm:flex h-12 w-12 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-[0_10px_26px_rgba(8,46,43,0.22)] transition-transform duration-150 hover:scale-105 hover:bg-[#15803d]"
    >
      <WhatsAppIcon size={22} />
    </a>
  );
}
