"use client";

import { WhatsAppIcon } from "./ui/Icons";

export default function WhatsAppChat() {
  return (
    <a
      href="https://wa.me/918809976942?text=Hello%2C%20I%20need%20help%20with%20college%20admission"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[122px] right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-[0_8px_24px_rgba(1,24,69,0.22)] transition-transform duration-150 hover:scale-105 hover:bg-[#15803d]"
    >
      <WhatsAppIcon size={22} />
    </a>
  );
}
