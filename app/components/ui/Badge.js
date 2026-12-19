// Amber is reserved strictly for "BSCC Eligible" / "NAAC Accredited" highlights.
const TONES = {
  neutral: "bg-[#f8fafc] text-[#475569] border border-[#e2e8f0]",
  mono: "bg-[#f1f5f9] text-[#0f172a] border border-[#e2e8f0] font-mono-num",
  cobalt: "bg-[#eff6ff] text-[#1e40af] border border-[#bfdbfe]",
  blue: "bg-[#eff6ff] text-[#1e40af] border border-[#bfdbfe]",
  teal: "bg-[#f1f5f9] text-[#0f172a] border border-[#cbd5e1]",
  amber: "bg-[#fffbeb] text-[#92400e] border border-[#d97706]/50",
  marigold: "bg-[#fffbeb] text-[#92400e] border border-[#d97706]/50",
  navy: "bg-[#0f172a] text-white border border-[#0f172a]",
  primary: "bg-[#1d4ed8] text-white border border-[#1d4ed8]",
  success: "bg-[#f0fdf4] text-[#166534] border border-[#bbf7d0]",
  warning: "bg-[#fffbeb] text-[#92400e] border border-[#fde68a]",
  danger: "bg-[#fef2f2] text-[#b91c1c] border border-[#fecaca]",
  "outline-light": "bg-white/10 text-white border border-white/25",
  "amber-dark": "bg-[#d97706]/20 text-[#fde68a] border border-[#d97706]/60",
};

export default function Badge({
  children,
  tone = "neutral",
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[11.5px] font-semibold leading-tight whitespace-nowrap ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
