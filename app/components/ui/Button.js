import Link from "next/link";

const VARIANTS = {
  primary:
    "bg-[#1d4ed8] text-white border border-[#1d4ed8] hover:bg-[#1e40af] hover:border-[#1e40af] active:bg-[#1e3a8a] disabled:bg-[#cbd5e1] disabled:border-[#cbd5e1] disabled:text-[#475569]",
  secondary:
    "bg-white text-[#0f172a] border border-[#0f172a] hover:bg-[#f8fafc] active:bg-[#f1f5f9] disabled:border-[#cbd5e1] disabled:text-[#64748b]",
  outline:
    "bg-white text-[#0f172a] border border-[#cbd5e1] hover:border-[#0f172a] hover:bg-[#f8fafc] disabled:text-[#94a3b8]",
  accent:
    "bg-[#1d4ed8] text-white border border-[#1d4ed8] hover:bg-[#1e40af] hover:border-[#1e40af]",
  light:
    "bg-white text-[#0f172a] border border-white hover:bg-[#f8fafc]",
  "outline-light":
    "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/10",
  ghost:
    "bg-transparent text-[#0f172a] border border-transparent hover:bg-[#f1f5f9]",
  subtle:
    "bg-[#f8fafc] text-[#0f172a] border border-[#cbd5e1] hover:border-[#0f172a] hover:bg-[#f1f5f9]",
  danger:
    "bg-[#b91c1c] text-white border border-[#b91c1c] hover:bg-[#991b1b] hover:border-[#991b1b]",
  success:
    "bg-[#166534] text-white border border-[#166534] hover:bg-[#14532d]",
};

const SIZES = {
  sm: "min-h-[44px] px-4 py-2 text-[13.5px]",
  md: "min-h-[44px] px-5 py-2.5 text-[14px]",
  lg: "min-h-[48px] px-6 py-3 text-[15px]",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  href,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 font-semibold rounded-[6px] whitespace-nowrap cursor-pointer select-none",
    "transition-[background-color,border-color,color] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "disabled:cursor-not-allowed",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
