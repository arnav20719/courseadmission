const TONES = {
  neutral: "bg-[#f3ede2] text-[#162120] border border-[#e3ddd1]",
  teal: "bg-[#e4f2ef] text-[#0b4641] border border-[#b7ddd6]",
  blue: "bg-[#e4f2ef] text-[#0b4641] border border-[#b7ddd6]",
  marigold: "bg-[#fef3c7] text-[#92400e] border border-[#fcd34d]",
  navy: "bg-[#082e2b] text-white border border-[#082e2b]",
  primary: "bg-[#0f5c56] text-white border border-[#0f5c56]",
  success: "bg-[#dcfce7] text-[#166534] border border-[#bbf7d0]",
  warning: "bg-[#fef3c7] text-[#92400e] border border-[#fde68a]",
  danger: "bg-[#fee2e2] text-[#b91c1c] border border-[#fecaca]",
  "outline-light": "bg-white/10 text-white border border-white/25",
};

export default function Badge({
  children,
  tone = "neutral",
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold whitespace-nowrap ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
