export default function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "left",
  tone = "light",
  className = "",
  titleAs: TitleTag = "h2",
}) {
  const isDark = tone === "dark";
  const alignCls =
    align === "center"
      ? "text-center items-center mx-auto max-w-[720px]"
      : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignCls} ${className}`}>
      {eyebrow && (
        <span className={isDark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</span>
      )}
      {(title || accent) && (
        <TitleTag
          className={`font-display text-[clamp(1.75rem,3vw,2.45rem)] font-extrabold leading-[1.12] tracking-[-0.025em] ${
            isDark ? "text-white" : "text-[#0f172a]"
          }`}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span className={isDark ? "headline-italic-dark" : "headline-italic"}>
                {accent}
              </span>
            </>
          )}
        </TitleTag>
      )}
      {subtitle && (
        <p
          className={`max-w-[640px] text-[15px] md:text-[16px] leading-[1.6] ${
            isDark ? "text-[#cbd5e1]" : "text-[#475569]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
