const TONES = {
  light: "bg-white border border-[#e2e8f0] text-[#0f172a]",
  white: "bg-white border border-[#e2e8f0] text-[#0f172a]",
  surface: "bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a]",
  subtle: "bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a]",
  paper: "bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a]",
  ice: "bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a]",
  dark: "bg-[#0f172a] border border-white/15 text-white",
  navy: "bg-[#0f172a] border border-[#1e293b] text-white",
  teal: "bg-[#0f172a] border border-[#1e293b] text-white",
  amber: "bg-[#fffbeb] border border-[#fcd34d] text-[#92400e]",
  marigold: "bg-[#fffbeb] border border-[#fcd34d] text-[#92400e]",
};

export default function Card({
  children,
  tone = "light",
  interactive = false,
  padding = "p-6",
  radius = "rounded-[6px]",
  className = "",
  as: Tag = "div",
  ...props
}) {
  const hoverCls = interactive
    ? "transition-colors duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#0f172a]"
    : "";

  return (
    <Tag
      className={`${radius} ${TONES[tone] || TONES.light} ${padding} ${hoverCls} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
