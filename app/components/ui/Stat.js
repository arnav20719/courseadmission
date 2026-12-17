export default function Stat({
  value,
  label,
  footnote,
  tone = "light",
  className = "",
}) {
  const isDark = tone === "dark";

  return (
    <div className={className}>
      <p
        className={`font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] ${
          isDark ? "text-[#fcd34d]" : "text-[#0f5c56]"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-1.5 text-[14px] font-medium ${
          isDark ? "text-white" : "text-[#162120]"
        }`}
      >
        {label}
      </p>
      {footnote && (
        <p
          className={`mt-1 text-[12px] ${
            isDark ? "text-white/70" : "text-[#62706e]"
          }`}
        >
          {footnote}
        </p>
      )}
    </div>
  );
}
