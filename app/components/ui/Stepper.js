export default function Stepper({ steps = [], className = "" }) {
  return (
    <ol
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      {steps.map((step, idx) => (
        <li
          key={step.number || step.title || idx}
          className="relative flex flex-col justify-between rounded-xl border border-[#e3ddd1] bg-white p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-[#e4f2ef] px-2.5 text-[12px] font-semibold text-[#0f5c56]">
                {step.number || String(idx + 1).padStart(2, "0")}
              </span>
              {step.tag && (
                <span className="text-[11px] font-medium text-[#62706e]">
                  {step.tag}
                </span>
              )}
            </div>
            <h3 className="mt-4 font-[var(--font-display)] text-[19px] font-semibold leading-[1.3] text-[#162120]">
              {step.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#4b5856]">
              {step.description}
            </p>
          </div>
          {step.footnote && (
            <p className="mt-4 border-t border-[#e3ddd1] pt-3 text-[12px] font-medium text-[#0f5c56]">
              {step.footnote}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
