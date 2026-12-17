import Container from "./Container";

const TONES = {
  paper: "bg-[#faf7f2] text-[#162120]",
  white: "bg-white text-[#162120]",
  surface: "bg-[#f3ede2] text-[#162120]",
  teal: "teal-band-bg text-white",
  ink: "bg-[#082e2b] text-white",
};

const PADDING = {
  none: "",
  sm: "py-10 sm:py-12",
  md: "py-14 sm:py-16 lg:py-20",
  lg: "py-16 sm:py-20 lg:py-24",
};

export default function Section({
  children,
  tone = "paper",
  padding = "md",
  containerSize = "default",
  border = false,
  className = "",
  containerClassName = "",
  id,
  ...props
}) {
  const borderCls = border ? "border-y border-[#e3ddd1]" : "";

  return (
    <section
      id={id}
      className={`${TONES[tone] || TONES.paper} ${PADDING[padding] || PADDING.md} ${borderCls} ${className}`}
      {...props}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
