export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  bracketed = true,
  className = "",
  titleAs: TitleTag = "h2",
}) {
  const isDark = tone === "dark";
  const alignCls =
    align === "left"
      ? "text-left items-start"
      : "text-center items-center mx-auto max-w-[740px]";

  return (
    <div className={`flex flex-col gap-3 ${alignCls} ${className}`}>
      {eyebrow && (
        <span
          className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
            isDark ? "text-[#7cc4ff]" : "text-[#004ce5]"
          }`}
        >
          {bracketed ? `< ${eyebrow} >` : eyebrow}
        </span>
      )}
      {title && (
        <TitleTag
          className={`font-[var(--font-display)] text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.18] tracking-[-0.02em] ${
            isDark ? "text-white" : "text-[#011845]"
          }`}
        >
          {title}
        </TitleTag>
      )}
      {subtitle && (
        <p
          className={`text-[15px] md:text-[16px] leading-[1.6] ${
            isDark ? "text-white/75" : "text-[#52525c]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
