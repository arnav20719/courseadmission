import Link from "next/link";

export default function Chip({
  children,
  active = false,
  href,
  onClick,
  tone = "paper",
  className = "",
  type = "button",
  ...props
}) {
  const baseCls =
    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer";

  const stateCls =
    tone === "dark"
      ? active
        ? "border-[#fcd34d] bg-[#d97706] text-white"
        : "border-white/25 bg-white/10 text-white hover:bg-white/20"
      : active
      ? "border-[#0f5c56] bg-[#0f5c56] text-white"
      : "border-[#cbc3b3] bg-white text-[#162120] hover:border-[#0f5c56] hover:bg-[#e4f2ef] hover:text-[#082e2b]";

  const classes = `${baseCls} ${stateCls} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
