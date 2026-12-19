export default function Stat({
  value,
  label,
  footnote,
  tone = "light",
  size = "md",
  className = "",
}) {
  const isDark = tone === "dark";
  const valueSize =
    size === "lg"
      ? "text-[clamp(2rem,3.6vw,3.1rem)]"
      : "text-[clamp(1.6rem,2.4vw,2.15rem)]";

  return (
    <div className={className}>
      <p
        className={`font-mono-num ${valueSize} font-semibold leading-[1.08] tracking-[-0.03em] ${
          isDark ? "text-white" : "text-[#0f172a]"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-1.5 text-[13px] font-semibold leading-snug ${
          isDark ? "text-[#93c5fd]" : "text-[#0f172a]"
        }`}
      >
        {label}
      </p>
      {footnote && (
        <p
          className={`mt-1 text-[12px] leading-snug ${
            isDark ? "text-[#cbd5e1]" : "text-[#475569]"
          }`}
        >
          {footnote}
        </p>
      )}
    </div>
  );
}
