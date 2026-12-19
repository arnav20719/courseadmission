export default function Stepper({ steps = [], className = "" }) {
  return (
    <ol className={`grid grid-cols-1 border-t border-l border-[#e2e8f0] sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {steps.map((step, idx) => (
        <li
          key={step.number || step.title || idx}
          className="relative flex flex-col justify-between border-r border-b border-[#e2e8f0] bg-white p-6"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono-num text-[13px] font-semibold text-[#1d4ed8]">
                {step.number || String(idx + 1).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-[#e2e8f0]" aria-hidden="true" />
              {step.tag && (
                <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.06em] text-[#475569]">
                  {step.tag}
                </span>
              )}
            </div>
            <h3 className="mt-5 font-display text-[19px] font-bold leading-[1.25] tracking-[-0.02em] text-[#0f172a]">
              {step.title}
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569]">
              {step.description}
            </p>
          </div>
          {step.footnote && (
            <p className="mt-5 border-t border-[#e2e8f0] pt-3 font-mono-num text-[12px] font-medium text-[#1d4ed8]">
              {step.footnote}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
