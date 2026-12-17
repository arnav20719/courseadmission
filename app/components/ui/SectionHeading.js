export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className = "",
  titleAs: TitleTag = "h2",
}) {
  const isDark = tone === "dark";
  const alignCls =
    align === "left"
      ? "text-left items-start"
      : "text-center items-center mx-auto max-w-[720px]";

  return (
    <div className={`flex flex-col gap-3 ${alignCls} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] uppercase ${
            isDark ? "text-[#fcd34d]" : "text-[#0f5c56]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              isDark ? "bg-[#fcd34d]" : "bg-[#d97706]"
            }`}
          />
          {eyebrow}
        </span>
      )}
      {title && (
        <TitleTag
          className={`font-[var(--font-display)] text-[clamp(1.85rem,3.1vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.02em] ${
            isDark ? "text-white" : "text-[#162120]"
          }`}
        >
          {title}
        </TitleTag>
      )}
      {subtitle && (
        <p
          className={`text-[15px] md:text-[16.5px] leading-[1.65] ${
            isDark ? "text-white/80" : "text-[#4b5856]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
