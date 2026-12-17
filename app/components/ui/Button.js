import Link from "next/link";

const VARIANTS = {
  primary:
    "bg-[#0f5c56] text-white border border-transparent hover:bg-[#0b4641] active:bg-[#082e2b] disabled:bg-[#cbc3b3] disabled:text-[#4b5856]",
  secondary:
    "bg-white text-[#082e2b] border border-[#0f5c56] hover:bg-[#e4f2ef] active:bg-[#cce8e2] disabled:border-[#cbc3b3] disabled:text-[#62706e]",
  accent:
    "bg-[#d97706] text-white border border-transparent hover:bg-[#b45309] active:bg-[#92400e] disabled:bg-[#cbc3b3]",
  light:
    "bg-white text-[#082e2b] border border-white hover:bg-[#faf7f2]",
  "outline-light":
    "bg-transparent text-white border border-white/45 hover:border-white hover:bg-white/10",
  ghost:
    "bg-transparent text-[#162120] border border-transparent hover:bg-[#f3ede2]",
  subtle:
    "bg-[#f3ede2] text-[#162120] border border-[#e3ddd1] hover:border-[#0f5c56] hover:bg-[#e4f2ef]",
  danger:
    "bg-[#b91c1c] text-white border border-transparent hover:bg-[#991b1b]",
  success:
    "bg-[#166534] text-white border border-transparent hover:bg-[#14532d]",
};

const SIZES = {
  sm: "min-h-[38px] px-4 py-2 text-[13px]",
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
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg whitespace-nowrap cursor-pointer select-none",
    "transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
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
