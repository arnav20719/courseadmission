"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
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
  BuildingIcon,
  BookOpenIcon,
  ClockIcon,
  WalletIcon,
  CheckCircleIcon,
  BarChartIcon,
  PhoneIcon,
} from "../../components/ui/Icons";
import { SITE } from "@/lib/site";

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
        const next = [...list.slice(-2), {
          id: college.id,
          slug: college.slug,
          name: college.name,
          state: college.state,
          city: college.city,
          stream: college.stream,
          type: college.type,
          fees_ug_inr: college.fees_ug_inr || null,
        }];
        localStorage.setItem("compareColleges", JSON.stringify(next));
      }
      setAddedToCompare(true);
    } catch {
      setAddedToCompare(true);
    }
  };

  if (loading) {
    return (
      <Container className="py-14 space-y-6">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-12 w-3/4" />
        <div className="flex gap-3">
          <Skeleton className="h-7 w-28" />
          <Skeleton className="h-7 w-24" />
          <Skeleton className="h-7 w-24" />
        </div>
        <Skeleton className="h-64 w-full" />
      </Container>
    );
  }

  if (!college) {
    return (
      <Container className="py-20 text-center">
        <h1 className="font-[var(--font-display)] text-[28px] font-semibold text-[#162120]">
          College not found.
        </h1>
        <p className="mt-2 text-[15px] text-[#4b5856]">
          We could not find details for the requested institution.
        </p>
        <Button href="/colleges" variant="primary" className="mt-6">
          Browse All Colleges
        </Button>
      </Container>
    );
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Colleges", item: `${SITE.url}/colleges` },
      {
        "@type": "ListItem",
        position: 3,
        name: college.name,
        item: `${SITE.url}/colleges/${college.slug}`,
      },
    ],
  };

  const placementLines = college.enrichedSections?.Placement || [];
  const reviewLines = college.enrichedSections?.Reviews || [];
  const hasPlacementMetrics = Boolean(
    college.placement_avg_lpa || college.rating || college.nirf_rank || placementLines.length > 0
  );

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <div className="space-y-6">
          {college.about && (
            <Card>
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                About {college.name}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#4b5856]">
                {college.about}
              </p>

              {(college.aisheCode ||
                college.collegeType ||
                college.management ||
                college.establishedYear ||
                college.affiliatingUniversity ||
                college.bsccCode ||
                college.pincode ||
                college.email ||
                college.website) && (
                <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#e3ddd1] pt-5 text-[14px] sm:grid-cols-2">
                  {college.aisheCode && (
                    <div>
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        AISHE Code
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">{college.aisheCode}</dd>
                    </div>
                  )}
                  {college.collegeType && (
                    <div>
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        Institution Type
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">{college.collegeType}</dd>
                    </div>
                  )}
                  {college.management && college.management !== "Not listed" && (
                    <div>
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        Management
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">{college.management}</dd>
                    </div>
                  )}
                  {college.establishedYear && (
                    <div>
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        Established
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">{college.establishedYear}</dd>
                    </div>
                  )}
                  {college.affiliatingUniversity && (
                    <div>
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        Affiliating University
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">
                        {college.affiliatingUniversity}
                        {college.affiliatingUniversityType
                          ? ` (${college.affiliatingUniversityType})`
                          : ""}
                      </dd>
                    </div>
                  )}
                  {college.bsccCode && (
                    <div>
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        BSCC College Code
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">{college.bsccCode}</dd>
                    </div>
                  )}
                  {college.pincode && (
                    <div>
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        Pincode
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">{college.pincode}</dd>
                    </div>
                  )}
                  {college.email && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        Institute Email
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#162120]">{college.email}</dd>
                    </div>
                  )}
                  {college.website && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                        Official Website
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={college.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all font-medium text-[#0f5c56] hover:underline"
                        >
                          {college.website}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </Card>
          )}

          {(college.naacGrade || college.bsccEligible) && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {college.naacGrade && (
                <Card>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
                    Accreditation
                  </p>
                  <h3 className="mt-1 font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">
                    NAAC Grade {college.naacGrade}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#4b5856]">
                    {college.naacCgpa ? `CGPA: ${college.naacCgpa}. ` : ""}
                    {college.naacPeriod ? `Accredited between ${college.naacPeriod}` : ""}
                    {college.naacReportYear
                      ? ` (NAAC Annual Report ${college.naacReportYear}).`
                      : "."}
                  </p>
                </Card>
              )}
              {college.bsccEligible && (
                <Card tone="ice">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0b4641]">
                    Education Loan Support
                  </p>
                  <h3 className="mt-1 font-[var(--font-display)] text-[20px] font-semibold text-[#082e2b]">
                    Bihar Student Credit Card Eligible
                  </h3>
                  <p className="mt-2 text-[14px] text-[#4b5856]">
                    Listed on the BSCC eligible-institutions dataset
                    {college.bsccInfo?.instituteType
                      ? ` (${college.bsccInfo.instituteType})`
                      : ""}
                    . Confirm final course eligibility on the MNSSBY portal before applying.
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
      label: "Courses & fees",
      content: (
        <div className="space-y-6">
          {college.fees_ug_inr && (
            <Card tone="ice" className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0f5c56] text-white">
                  <WalletIcon size={20} />
                </span>
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0b4641]">
                    Estimated UG Annual Tuition
                  </p>
                  <p className="font-[var(--font-display)] text-[24px] font-semibold text-[#082e2b]">
                    ₹{college.fees_ug_inr.toLocaleString()}/year
                  </p>
                </div>
              </div>
              <Button href="/compare" variant="secondary" size="sm">
                Compare Fees
              </Button>
            </Card>
          )}

          {Array.isArray(college.enrichedSections?.Fees) &&
            college.enrichedSections.Fees.length > 0 && (
              <Card>
                <h3 className="font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">
                  Fee Notes
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-[#4b5856]">
                  {college.enrichedSections.Fees.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </Card>
            )}

          {college.courses && college.courses.length > 0 ? (
            <Card>
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                Courses Offered ({college.courses.length})
              </h2>
              <div className="mt-4 divide-y divide-[#e3ddd1] border-t border-[#e3ddd1]">
                {college.courses.map((course, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-[#162120]">
                        {course.name}
                      </h3>
                      {course.duration && (
                        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#4b5856]">
                          <ClockIcon size={13} className="text-[#0f5c56]" />
                          Duration: {course.duration}
                        </p>
                      )}
                    </div>
                    {course.fees && (
                      <p className="text-[15px] font-semibold text-[#0f5c56]">
                        ₹{course.fees.toLocaleString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          ) : (
            !college.fees_ug_inr && (
              <Card tone="paper">
                <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#162120]">
                  Request current course &amp; fee brochure
                </h3>
                <p className="mt-1.5 text-[14px] text-[#4b5856]">
                  Detailed fee rows for {college.name} are not listed in the database. Use the counselling desk on the right to get verified 2026 fee details.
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {college.placement_avg_lpa && (
                <Card tone="ice">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0b4641]">
                    Avg Placement
                  </p>
                  <p className="mt-1 font-[var(--font-display)] text-[24px] font-semibold text-[#082e2b]">
                    {college.placement_avg_lpa} LPA
                  </p>
                </Card>
              )}
              {college.rating && (
                <Card tone="paper">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                    Rating
                  </p>
                  <p className="mt-1 font-[var(--font-display)] text-[24px] font-semibold text-[#162120]">
                    {college.rating} / 5
                  </p>
                </Card>
              )}
              {college.nirf_rank && (
                <Card tone="marigold">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#92400e]">
                    NIRF Rank
                  </p>
                  <p className="mt-1 font-[var(--font-display)] text-[24px] font-semibold text-[#78350f]">
                    #{college.nirf_rank}
                  </p>
                </Card>
              )}
            </div>
          )}

          {placementLines.length > 0 && (
            <Card>
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                Placement Summary
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-[#4b5856]">
                {placementLines.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      ) : (
        <Card tone="paper">
          <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#162120]">
            No placement report listed yet
          </h3>
          <p className="mt-1.5 text-[14px] text-[#4b5856]">
            We only display placement metrics and NIRF figures when verified data exists for an institution. Ask our counsellors for guidance on historical outcomes.
          </p>
        </Card>
      ),
    },
    {
      id: "reviews",
      label: "Reviews",
      content: (
        <div className="space-y-6">
          {reviewLines.length > 0 ? (
            <Card>
              <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#162120]">
                Campus Notes &amp; Reviews
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-[#4b5856]">
                {reviewLines.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </Card>
          ) : (
            <Card tone="paper" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#162120]">
                  Share your experience at {college.name}
                </h3>
                <p className="mt-1 text-[14px] text-[#4b5856]">
                  Student reviews help Class 12 applicants understand hostel life, faculty, and campus facilities.
                </p>
              </div>
              <Button href="/write-review" variant="secondary" size="md">
                Write a Review
              </Button>
            </Card>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#faf7f2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Sticky Summary Header */}
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-8 sm:py-12">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/colleges"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline"
            >
              <ChevronLeftIcon size={15} />
              Back to Colleges
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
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
                  View Comparison →
                </Button>
              )}
              <Button href="#counsellor-desk" variant="accent" size="sm">
                <PhoneIcon size={14} />
                Talk to a Counsellor
              </Button>
            </div>
          </div>

          <h1 className="mt-5 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#162120]">
            {college.name}
          </h1>

          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="teal">
              <MapPinIcon size={13} />
              {college.city ? `${college.city}, ` : ""}
              {college.state}
            </Badge>
            <Badge
              tone={
                college.type?.toLowerCase().includes("gov") ? "success" : "marigold"
              }
            >
              <BuildingIcon size={13} />
              {college.type}
            </Badge>
            <Badge tone="neutral">
              <BookOpenIcon size={13} />
              {college.stream}
            </Badge>
          </div>
        </Container>
      </section>

      {/* Main Tabbed Content + Sticky Inquiry Sidebar */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <Tabs items={tabs} label="College information sections" />
            </div>

            <aside id="counsellor-desk" className="lg:col-span-4 lg:sticky lg:top-[84px]">
              <Card className="border-t-4 border-t-[#0f5c56]">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
                  Free Counselling Desk
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">
                  Ask about {college.name}
                </h2>
                <p className="mt-1 mb-5 text-[13.5px] text-[#4b5856]">
                  Get fee structure, admission dates, and BSCC guidance.
                </p>
                <AdmissionForm collegeName={college.name} />
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
