const TONES = {
  neutral: "bg-[#f5f5f5] text-[#121212] border border-[#e4e4e4]",
  blue: "bg-[#e9f1ff] text-[#003092] border border-[#c8daff]",
  navy: "bg-[#011845] text-white border border-[#011845]",
  royal: "bg-[#004ce5] text-white border border-[#004ce5]",
  success: "bg-[#dcfce7] text-[#006624] border border-[#bbf7d0]",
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
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap rounded-none ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
