const TONES = {
  light: "bg-white border border-[#e3ddd1] text-[#162120] shadow-[0_2px_10px_rgba(8,46,43,0.03)]",
  subtle: "bg-[#f3ede2] border border-[#e3ddd1] text-[#162120]",
  paper: "bg-[#faf7f2] border border-[#e3ddd1] text-[#162120]",
  ice: "bg-[#e4f2ef] border border-[#b7ddd6] text-[#082e2b]",
  marigold: "bg-[#fef3c7] border border-[#fcd34d] text-[#78350f]",
  dark: "bg-[#082e2b] border border-white/15 text-white",
  teal: "teal-band-bg border border-[#0f5c56] text-white",
};

export default function Card({
  children,
  tone = "light",
  interactive = false,
  padding = "p-6",
  className = "",
  as: Tag = "div",
  ...props
}) {
  const hoverCls = interactive
    ? "transition-[border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#0f5c56] hover:shadow-[0_10px_24px_rgba(8,46,43,0.07)]"
    : "";

  return (
    <Tag
      className={`rounded-xl ${TONES[tone] || TONES.light} ${padding} ${hoverCls} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
