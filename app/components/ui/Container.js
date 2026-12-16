const WIDTHS = {
  default: "max-w-[1280px]",
  wide: "max-w-[1440px]",
  narrow: "max-w-[820px]",
};

export default function Container({
  children,
  size = "default",
  className = "",
  as: Tag = "div",
  ...props
}) {
  return (
    <Tag
      className={`mx-auto w-full ${WIDTHS[size] || WIDTHS.default} px-4 sm:px-6 lg:px-8 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
