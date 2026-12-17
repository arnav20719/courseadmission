const baseField =
  "w-full min-h-[44px] px-3.5 py-2.5 bg-white text-[#162120] text-[15px] placeholder:text-[#62706e] border border-[#cbc3b3] rounded-lg transition-colors duration-150 focus:outline-none focus:border-[#0f5c56] focus:ring-2 focus:ring-[#0f5c56]/15 disabled:bg-[#f3ede2] disabled:text-[#62706e]";

export function FieldLabel({ htmlFor, children, required = false, className = "" }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block mb-1.5 text-[13px] font-semibold text-[#162120] ${className}`}
    >
      {children}
      {required && <span className="ml-0.5 text-[#b91c1c]">*</span>}
    </label>
  );
}

export function FieldError({ children, className = "" }) {
  if (!children) return null;
  return (
    <p role="alert" className={`mt-1.5 text-[12.5px] font-medium text-[#b91c1c] ${className}`}>
      {children}
    </p>
  );
}

export function Field({
  label,
  htmlFor,
  required = false,
  error,
  hint,
  children,
  className = "",
}) {
  return (
    <div className={className}>
      {label && (
        <FieldLabel htmlFor={htmlFor} required={required}>
          {label}
        </FieldLabel>
      )}
      {children}
      {hint && !error && (
        <p className="mt-1 text-[12px] text-[#62706e]">{hint}</p>
      )}
      <FieldError>{error}</FieldError>
    </div>
  );
}

export function Input({ className = "", hasError = false, ...props }) {
  return (
    <input
      className={`${baseField} ${
        hasError ? "border-[#b91c1c] focus:border-[#b91c1c] focus:ring-[#b91c1c]/15" : ""
      } ${className}`}
      {...props}
    />
  );
}

export function Select({ className = "", hasError = false, children, ...props }) {
  return (
    <select
      className={`${baseField} cursor-pointer ${
        hasError ? "border-[#b91c1c] focus:border-[#b91c1c] focus:ring-[#b91c1c]/15" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

export function Textarea({ className = "", hasError = false, ...props }) {
  return (
    <textarea
      className={`${baseField} min-h-[104px] resize-y ${
        hasError ? "border-[#b91c1c] focus:border-[#b91c1c] focus:ring-[#b91c1c]/15" : ""
      } ${className}`}
      {...props}
    />
  );
}

export default Input;
