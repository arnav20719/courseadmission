"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import AdmissionForm from "../../components/AdmissionForm";
import {
  Container,
  Badge,
  Card,
  Skeleton,
  Button,
  Tabs,
} from "../../components/ui";
import {
  ChevronLeftIcon,
  MapPinIcon,
  ClockIcon,
  CheckCircleIcon,
  BarChartIcon,
  PhoneIcon,
  ExternalLinkIcon,
} from "../../components/ui/Icons";

export default function CollegeDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addedToCompare, setAddedToCompare] = useState(false);

  useEffect(() => {
    const hasSubmitted = localStorage.getItem("hasSubmitted");
    if (hasSubmitted !== "true") {
      window.location.href = "/colleges";
      return;
    }

    fetch(`/api/college/${slug}`)
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        const item = data && !data.error ? data : null;
        setCollege(item);
        if (item) {
          const formatted = formatCollegeName(item.name);
          document.title = `${formatted.name} | ${SITE.name}`;
          try {
            const saved = JSON.parse(localStorage.getItem("compareColleges") || "[]");
            if (Array.isArray(saved) && saved.some((c) => c.slug === item.slug)) {
              setAddedToCompare(true);
            }
          } catch {
            // ignore storage errors
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, [slug]);

  const handleAddToCompare = () => {
    if (!college) return;
    try {
      const saved = JSON.parse(localStorage.getItem("compareColleges") || "[]");
      const list = Array.isArray(saved) ? saved : [];
      if (!list.some((c) => c.slug === college.slug)) {
        const next = [
          ...list.slice(-2),
          {
            id: college.id,
            slug: college.slug,
            name: college.name,
            state: college.state,
            city: college.city,
            stream: college.stream,
            type: college.type,
            fees_ug_inr: college.fees_ug_inr || null,
          },
        ];
        localStorage.setItem("compareColleges", JSON.stringify(next));
      }
      setAddedToCompare(true);
    } catch {
      setAddedToCompare(true);
    }
  };

  if (loading) {
    return (
      <div className="bg-white py-12">
        <Container className="space-y-6">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-10 w-3/4" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-64 w-full" />
        </Container>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="bg-[#f8fafc] py-20">
        <Container size="narrow" className="text-center">
          <h1 className="font-display text-[28px] font-extrabold text-[#0f172a]">
            College not found.
          </h1>
          <p className="mt-2 text-[15px] text-[#475569]">
            We could not find details for the requested institution record.
          </p>
          <Button href="/colleges" variant="primary" className="mt-6">
            Browse all colleges
          </Button>
        </Container>
      </div>
    );
  }

  const formatted = formatCollegeName(college.name);
  const displayCode = resolveDisplayCode(
    formatted.code,
    college.bsccCode,
    college.aisheCode
  );
  const formattedUniversity = college.affiliatingUniversity
    ? formatCollegeName(college.affiliatingUniversity).name
    : null;
  const isGov = String(college.type || "").toLowerCase().includes("gov");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Colleges", item: `${SITE.url}/colleges` },
      {
        "@type": "ListItem",
        position: 3,
        name: formatted.name,
        item: `${SITE.url}/colleges/${college.slug}`,
      },
    ],
  };

  const keyFactRows = [
    { label: "Record Code", value: displayCode, mono: true },
    { label: "Ownership Type", value: college.type || "—" },
    { label: "Institution Type", value: college.collegeType || "—" },
    {
      label: "Management",
      value: college.management && college.management !== "Not listed" ? college.management : null,
    },
    { label: "State / UT", value: college.state || "—" },
    { label: "District / City", value: college.city || "—" },
    {
      label: "Affiliating University",
      value: formattedUniversity
        ? `${formattedUniversity}${
            college.affiliatingUniversityType ? ` (${college.affiliatingUniversityType})` : ""
          }`
        : null,
    },
    { label: "Established", value: college.establishedYear, mono: true },
    {
      label: "Accreditation",
      value: college.naacGrade
        ? college.naacGrade === "NAAC"
          ? `NAAC Accredited${college.naacCgpa ? ` (CGPA ${college.naacCgpa})` : ""}`
          : `NAAC ${college.naacGrade}${college.naacCgpa ? ` (CGPA ${college.naacCgpa})` : ""}`
        : college.bsccInfo?.accreditation || null,
      mono: true,
    },
    {
      label: "Accreditation Validity",
      value: college.bsccInfo?.validUpto || college.naacPeriod || null,
      mono: true,
    },
    { label: "Pincode", value: college.pincode, mono: true },
    { label: "Setting", value: college.setting },
    { label: "Email", value: college.email },
  ].filter((row) => row.value && row.value !== "Not Available");

  const placementLines = college.enrichedSections?.Placement || [];
  const reviewLines = college.enrichedSections?.Reviews || [];
  const hasPlacementMetrics = Boolean(
    college.placement_avg_lpa || college.rating || college.nirf_rank || placementLines.length > 0
  );

  const tabs = [
    {
      id: "overview",
      label: "Overview & Key Facts",
      content: (
        <div className="space-y-6">
          {/* Hairline Key-Facts Table */}
          <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
            <table className="w-full border-collapse text-left text-[14px]">
              <tbody className="divide-y divide-[#e2e8f0]">
                {keyFactRows.map((row) => (
                  <tr key={row.label}>
                    <th className="w-44 sm:w-56 bg-[#f8fafc] px-4 py-3 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569] align-top">
                      {row.label}
                    </th>
                    <td
                      className={`px-4 py-3 text-[#0f172a] break-words ${
                        row.mono ? "font-mono-num" : ""
                      }`}
                    >
                      {row.value}
                    </td>
                  </tr>
                ))}
                {college.website && (
                  <tr>
                    <th className="w-44 sm:w-56 bg-[#f8fafc] px-4 py-3 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569]">
                      Official Website
                    </th>
                    <td className="px-4 py-3">
                      <a
                        href={college.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#1d4ed8] hover:underline break-all"
                      >
                        {college.website}
                        <ExternalLinkIcon size={13} className="shrink-0" />
                      </a>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {college.about && (
            <Card tone="white">
              <h2 className="font-display text-[19px] font-bold text-[#0f172a]">
                About this record
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569]">
                {college.about.replace(college.name, formatted.name)}
              </p>
            </Card>
          )}

          {(college.naacGrade || college.bsccEligible) && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {college.naacGrade && (
                <Card tone="white">
                  <Badge tone="amber">NAAC Accredited</Badge>
                  <h3 className="mt-3 font-display text-[18px] font-bold text-[#0f172a]">
                    Grade {college.naacGrade}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#475569]">
                    {college.naacCgpa ? `CGPA ${college.naacCgpa}. ` : ""}
                    {college.naacPeriod ? `Cycle: ${college.naacPeriod}. ` : ""}
                    {college.naacReportYear ? `Annual Report ${college.naacReportYear}.` : ""}
                  </p>
                </Card>
              )}
              {college.bsccEligible && (
                <Card tone="navy">
                  <Badge tone="amber-dark">BSCC Eligible</Badge>
                  <h3 className="mt-3 font-display text-[18px] font-bold text-white">
                    Bihar Student Credit Card Listed
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#cbd5e1]">
                    Included in the MNSSBY eligible-institution dataset
                    {college.bsccInfo?.instituteType
                      ? ` (${college.bsccInfo.instituteType})`
                      : ""}
                    . Confirm final course approval on the MNSSBY portal.
                  </p>
                </Card>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "courses",
      label: "Courses & Fees",
      content: (
        <div className="space-y-6">
          {college.fees_ug_inr && (
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e2e8f0] bg-[#f8fafc] p-5">
              <div>
                <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                  Listed UG Annual Tuition
                </p>
                <p className="mt-1 font-mono-num text-[24px] font-semibold text-[#0f172a]">
                  ₹{college.fees_ug_inr.toLocaleString("en-IN")}/yr
                </p>
              </div>
              <Button href="/compare" variant="secondary" size="sm">
                Compare fees
              </Button>
            </div>
          )}

          {Array.isArray(college.enrichedSections?.Fees) &&
            college.enrichedSections.Fees.length > 0 && (
              <Card>
                <h3 className="font-display text-[18px] font-bold text-[#0f172a]">
                  Fee Notes
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-[#475569]">
                  {college.enrichedSections.Fees.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </Card>
            )}

          {college.courses && college.courses.length > 0 ? (
            <div className="border border-[#e2e8f0] bg-white">
              <div className="border-b border-[#e2e8f0] bg-[#f8fafc] px-5 py-3">
                <h2 className="font-mono-num text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0f172a]">
                  Courses listed ({college.courses.length})
                </h2>
              </div>
              <div className="divide-y divide-[#e2e8f0]">
                {college.courses.map((course, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="text-[14.5px] font-semibold text-[#0f172a]">
                        {course.name}
                      </h3>
                      {course.duration && (
                        <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-[#475569]">
                          <ClockIcon size={13} />
                          {course.duration}
                        </p>
                      )}
                    </div>
                    {course.fees && (
                      <p className="font-mono-num text-[14.5px] font-semibold text-[#0f172a]">
                        ₹{course.fees.toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            !college.fees_ug_inr && (
              <Card tone="surface">
                <h3 className="font-display text-[18px] font-bold text-[#0f172a]">
                  Course &amp; fee rows not published in dataset
                </h3>
                <p className="mt-1.5 text-[14px] text-[#475569]">
                  Fee figures for {formatted.name} are not included in the imported
                  record. Submit the counselling form to request the latest 2026 fee
                  schedule.
                </p>
              </Card>
            )
          )}
        </div>
      ),
    },
    {
      id: "placements",
      label: "Placements",
      content: hasPlacementMetrics ? (
        <div className="space-y-6">
          {(college.placement_avg_lpa || college.rating || college.nirf_rank) && (
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#e2e8f0] bg-white">
              {college.placement_avg_lpa && (
                <div className="border-r border-b border-[#e2e8f0] p-5">
                  <p className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-[#475569]">
                    Avg Package
                  </p>
                  <p className="mt-1.5 font-mono-num text-[24px] font-semibold text-[#0f172a]">
                    {college.placement_avg_lpa} LPA
                  </p>
                </div>
              )}
              {college.rating && (
                <div className="border-r border-b border-[#e2e8f0] p-5">
                  <p className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-[#475569]">
                    Rating
                  </p>
                  <p className="mt-1.5 font-mono-num text-[24px] font-semibold text-[#0f172a]">
                    {college.rating} / 5
                  </p>
                </div>
              )}
              {college.nirf_rank && (
                <div className="border-r border-b border-[#e2e8f0] p-5">
                  <p className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-[#475569]">
                    NIRF Rank
                  </p>
                  <p className="mt-1.5 font-mono-num text-[24px] font-semibold text-[#0f172a]">
                    #{college.nirf_rank}
                  </p>
                </div>
              )}
            </div>
          )}

          {placementLines.length > 0 && (
            <Card>
              <h2 className="font-display text-[19px] font-bold text-[#0f172a]">
                Placement Summary
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-[#475569]">
                {placementLines.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      ) : (
        <Card tone="surface">
          <h3 className="font-display text-[18px] font-bold text-[#0f172a]">
            No placement report listed
          </h3>
          <p className="mt-1.5 text-[14px] text-[#475569]">
            Placement figures and NIRF rankings appear only when verified data is
            present for the institution.
          </p>
        </Card>
      ),
    },
    {
      id: "reviews",
      label: "Reviews",
      content:
        reviewLines.length > 0 ? (
          <Card>
            <h2 className="font-display text-[19px] font-bold text-[#0f172a]">
              Campus Notes &amp; Reviews
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-[#475569]">
              {reviewLines.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          </Card>
        ) : (
          <Card
            tone="surface"
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h3 className="font-display text-[18px] font-bold text-[#0f172a]">
                No approved reviews yet
              </h3>
              <p className="mt-1 text-[14px] text-[#475569]">
                Studied at {formatted.name}? Share a factual review for incoming students.
              </p>
            </div>
            <Button href="/write-review" variant="secondary" size="md">
              Write a review
            </Button>
          </Card>
        ),
    },
  ];

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Header Band */}
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-9 sm:py-12">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#1d4ed8]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/colleges"
                    className="inline-flex items-center gap-1 hover:text-[#1d4ed8]"
                  >
                    <ChevronLeftIcon size={13} />
                    Colleges
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#0f172a] truncate max-w-[260px]">
                  {formatted.name}
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={addedToCompare ? "subtle" : "secondary"}
                size="sm"
                onClick={handleAddToCompare}
              >
                {addedToCompare ? (
                  <>
                    <CheckCircleIcon size={14} className="text-[#166534]" />
                    Added to Compare
                  </>
                ) : (
                  <>
                    <BarChartIcon size={14} />
                    Add to Compare
                  </>
                )}
              </Button>
              {addedToCompare && (
                <Button href="/compare" variant="primary" size="sm">
                  View comparison →
                </Button>
              )}
              <Button href="#counsellor-desk" variant="primary" size="sm">
                <PhoneIcon size={14} />
                Ask counsellor
              </Button>
            </div>
          </div>

          <div className="mt-5 space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {displayCode && (
                <Badge tone="mono">CODE: {displayCode}</Badge>
              )}
              <Badge tone={isGov ? "success" : "neutral"}>{college.type}</Badge>
              {college.bsccEligible && <Badge tone="amber">BSCC Eligible</Badge>}
              {college.naacGrade && (
                <Badge tone="amber">
                  {college.naacGrade === "NAAC"
                    ? "NAAC Accredited"
                    : `NAAC ${college.naacGrade}`}
                </Badge>
              )}
            </div>

            <h1 className="font-display text-[clamp(1.65rem,3.2vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0f172a] break-words">
              {formatted.name}
            </h1>

            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon size={14} />
                {college.city ? `${college.city}, ` : ""}
                {college.state}
              </span>
              {college.stream && <span>{college.stream}</span>}
              {college.establishedYear && (
                <span className="font-mono-num">Est. {college.establishedYear}</span>
              )}
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content + Sticky Desktop CTA Card */}
      <section className="py-10 sm:py-14 pb-24 lg:pb-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8 min-w-0">
              <Tabs items={tabs} label="College information sections" />
            </div>

            <aside id="counsellor-desk" className="lg:col-span-4 lg:sticky lg:top-[88px]">
              <div className="overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
                <div className="bg-[#0f172a] px-5 py-4 text-white">
                  <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#93c5fd]">
                    Free counselling desk
                  </p>
                  <h2 className="mt-1 font-display text-[17px] font-bold leading-snug text-white break-words">
                    Ask about {formatted.name}
                  </h2>
                </div>
                <div className="p-5">
                  <AdmissionForm collegeName={formatted.name} />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
