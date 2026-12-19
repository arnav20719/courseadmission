import Link from "next/link";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import { Badge } from "./ui";
import { ArrowRightIcon, MapPinIcon } from "./ui/Icons";

export default function CollegeCard({
  college,
  href,
  headingAs: HeadingTag = "h3",
}) {
  if (!college) return null;

  const rawName = college.name || college["College Name"] || "";
  const formatted = formatCollegeName(rawName);
  const displayCode = resolveDisplayCode(
    formatted.code,
    college.bsccCode,
    college.collegeCode,
    college.aisheCode
  );
  const city = college.city || college["District Name"] || "";
  const state = college.state || college.State || "";
  const location = [city, state].filter((v) => v && v !== "—").join(", ");
  const ownership =
    college.type || college["Institute Type"] || college.college_type || "Institution";
  const isGov = String(ownership).toLowerCase().includes("gov");
  const naacGrade =
    college.naacGrade && college.naacGrade !== "NAAC"
      ? `NAAC ${college.naacGrade}`
      : college.naacGrade === "NAAC"
      ? "NAAC Accredited"
      : null;
  const bsccAcc = college["Accreditation Type"] || college.bsccInfo?.accreditation || "";
  const hasNirf = String(bsccAcc).toUpperCase().includes("NIRF");
  const hasNba = String(bsccAcc).toUpperCase().includes("NBA");
  const bsccEligible = Boolean(college.bsccEligible);
  const targetHref = href || `/colleges/${college.slug}`;

  return (
    <Link
      href={targetHref}
      className="group flex h-full min-w-0 flex-col justify-between rounded-[6px] border border-[#e2e8f0] bg-white p-5 transition-colors duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#0f172a]"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone={isGov ? "success" : "neutral"}>{ownership}</Badge>
          {displayCode && (
            <span className="font-mono-num text-[11px] font-medium text-[#475569] truncate">
              CODE: {displayCode}
            </span>
          )}
        </div>

        <HeadingTag
          title={formatted.name}
          className="mt-3.5 font-display text-[17px] font-bold leading-[1.3] tracking-[-0.015em] text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors break-words line-clamp-2 min-w-0"
        >
          {formatted.name}
        </HeadingTag>

        <div className="mt-3 space-y-1 text-[13px] text-[#475569] min-w-0">
          {location && (
            <p className="flex items-center gap-1.5 min-w-0">
              <MapPinIcon size={13} className="shrink-0 text-[#475569]" />
              <span className="truncate">{location}</span>
            </p>
          )}
          {(college.stream || college.establishedYear) && (
            <p className="truncate text-[12.5px]">
              {college.stream || ""}
              {college.stream && college.establishedYear ? " · " : ""}
              {college.establishedYear ? (
                <span className="font-mono-num">Est. {college.establishedYear}</span>
              ) : null}
            </p>
          )}
        </div>

        {(bsccEligible || naacGrade || hasNirf || hasNba) && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {bsccEligible && <Badge tone="amber">BSCC Eligible</Badge>}
            {naacGrade && <Badge tone="amber">{naacGrade}</Badge>}
            {hasNirf && <Badge tone="cobalt">NIRF Listed</Badge>}
            {hasNba && <Badge tone="cobalt">NBA</Badge>}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#e2e8f0] pt-3.5 text-[13px]">
        <span className="font-mono-num text-[12.5px] font-medium text-[#475569]">
          {college.fees_ug_inr
            ? `₹${college.fees_ug_inr.toLocaleString("en-IN")}/yr`
            : college.collegeType && college.collegeType !== "College"
            ? college.collegeType
            : "Record indexed"}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1d4ed8]">
          View details
          <ArrowRightIcon
            size={13}
            className="transition-transform duration-[160ms] group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
