const TONES = {
  light: "bg-white border border-[#e4e4e4] text-[#121212]",
  subtle: "bg-[#fafaf9] border border-[#e4e4e4] text-[#121212]",
  ice: "bg-[#e9f1ff] border border-[#c8daff] text-[#011845]",
  dark: "bg-[#011845] border border-white/15 text-white",
  blue: "bento-blue-card border border-[#004ce5] text-white",
  sky: "bento-sky-card border border-[#148eff] text-white",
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
    ? "transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#004ce5]"
    : "";

  return (
    <Tag
      className={`rounded-none ${TONES[tone] || TONES.light} ${padding} ${hoverCls} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
