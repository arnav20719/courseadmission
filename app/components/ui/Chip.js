import Link from "next/link";

export default function Chip({
  children,
  active = false,
  href,
  onClick,
  tone = "light",
  className = "",
  type = "button",
  ...props
}) {
  const baseCls =
    "inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer";

  const stateCls =
    tone === "dark"
      ? active
        ? "border-[#3b82f6] bg-[#1d4ed8] text-white"
        : "border-white/25 bg-white/5 text-white hover:bg-white/15 hover:border-white/40"
      : active
      ? "border-[#0f172a] bg-[#0f172a] text-white"
      : "border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#0f172a] hover:bg-[#f8fafc]";

  const classes = `${baseCls} ${stateCls} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-pressed={typeof onClick === "function" ? active : undefined}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}
