import Container from "./Container";

const TONES = {
  white: "bg-white text-[#0f172a]",
  canvas: "bg-white text-[#0f172a]",
  paper: "bg-[#f8fafc] text-[#0f172a]",
  surface: "bg-[#f8fafc] text-[#0f172a]",
  navy: "bg-[#0f172a] text-white",
  ink: "bg-[#0f172a] text-white",
  teal: "bg-[#0f172a] text-white",
};

const PADDING = {
  none: "",
  sm: "py-10 md:py-12",
  md: "py-16 md:py-20",
  lg: "py-16 md:py-24",
};

export default function Section({
  children,
  tone = "white",
  padding = "md",
  containerSize = "default",
  border = false,
  className = "",
  containerClassName = "",
  id,
  ...props
}) {
  const isDark = tone === "navy" || tone === "ink" || tone === "teal";
  const borderCls = border
    ? isDark
      ? "border-y border-white/10"
      : "border-y border-[#e2e8f0]"
    : "";

  return (
    <section
      id={id}
      className={`${TONES[tone] || TONES.white} ${PADDING[padding] || PADDING.md} ${borderCls} ${className}`}
      {...props}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
