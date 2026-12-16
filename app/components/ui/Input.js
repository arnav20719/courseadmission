const baseField =
  "w-full min-h-[44px] px-3.5 py-2.5 bg-white text-[#121212] text-[15px] placeholder:text-[#73737c] border border-[#d1d5dc] rounded-none transition-colors duration-150 focus:outline-none focus:border-[#004ce5] focus:ring-2 focus:ring-[#004ce5]/15 disabled:bg-[#f5f5f5] disabled:text-[#616161]";

export function FieldLabel({ htmlFor, children, required = false, className = "" }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block mb-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#011845] ${className}`}
    >
      {children}
      {required && <span className="ml-0.5 text-[#b91c1c]">*</span>}
    </label>
  );
}

export function FieldError({ children, className = "" }) {
  if (!children) return null;
  return (
    <p role="alert" className={`mt-1 text-[12px] font-medium text-[#b91c1c] ${className}`}>
      {children}
    </p>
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
