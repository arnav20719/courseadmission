import Link from "next/link";

const VARIANTS = {
  primary:
    "bg-[#004ce5] text-white border border-transparent hover:bg-[#003bb3] active:bg-[#003092] disabled:bg-[#d1d5dc] disabled:text-[#616161]",
  secondary:
    "bg-white text-[#011a53] border border-[#011a53] hover:bg-[#e9f1ff] active:bg-[#d6e4ff] disabled:border-[#d1d5dc] disabled:text-[#616161]",
  light:
    "bg-white text-[#011845] border border-white hover:bg-[#e9f1ff] active:bg-[#d6e4ff]",
  "outline-light":
    "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/10",
  ghost:
    "bg-transparent text-[#121212] border border-transparent hover:bg-[#f5f5f5]",
  subtle:
    "bg-[#f5f5f5] text-[#011845] border border-[#e4e4e4] hover:border-[#011a53] hover:bg-[#e9f1ff]",
  danger:
    "bg-[#b91c1c] text-white border border-transparent hover:bg-[#991b1b]",
  success:
    "bg-[#006624] text-white border border-transparent hover:bg-[#00521d]",
};

const SIZES = {
  sm: "min-h-[38px] px-4 py-2 text-[12px] tracking-[0.06em]",
  md: "min-h-[44px] px-6 py-2.5 text-[13px] tracking-[0.08em]",
  lg: "min-h-[48px] px-8 py-3 text-[13px] tracking-[0.1em]",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  uppercase = true,
  fullWidth = false,
  href,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap cursor-pointer select-none",
    "transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
    "disabled:cursor-not-allowed rounded-none",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    uppercase ? "uppercase" : "normal-case tracking-normal",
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
