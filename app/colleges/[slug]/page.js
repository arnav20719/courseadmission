"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import AdmissionForm from "../../components/AdmissionForm";
import { Container, Badge, Card, Skeleton, Button } from "../../components/ui";
import {
  ChevronLeftIcon,
  MapPinIcon,
  BuildingIcon,
  BookOpenIcon,
  ClockIcon,
  WalletIcon,
} from "../../components/ui/Icons";

export default function CollegeDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user has submitted the popup before
    const hasSubmitted = localStorage.getItem("hasSubmitted");

    if (hasSubmitted !== "true") {
      window.location.href = "/colleges";
      return;
    }

    fetch(`/api/college/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        setCollege(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, [slug]);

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
        <h1 className="font-[var(--font-display)] text-[28px] font-semibold text-[#011845]">
          College Not Found
        </h1>
        <p className="mt-2 text-[15px] text-[#52525c]">
          We could not find details for the requested institution.
        </p>
        <Button href="/colleges" variant="primary" className="mt-6">
          Browse All Colleges
        </Button>
      </Container>
    );
  }

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-10 sm:py-14">
        <Container>
          <Link
            href="/colleges"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]"
          >
            <ChevronLeftIcon size={15} />
            Back to Colleges
          </Link>

          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#011845]">
            {college.name}
          </h1>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Badge tone="blue">
              <MapPinIcon size={13} />
              {college.city}, {college.state}
            </Badge>
            <Badge
              tone={
                college.type?.toLowerCase().includes("gov") ? "success" : "warning"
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

      {/* Main Content + Sticky Inquiry Sidebar */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-8">
              {college.fees_ug_inr && (
                <Card tone="ice" className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center bg-[#004ce5] text-white">
                      <WalletIcon size={20} />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#003092]">
                        Estimated UG Annual Tuition
                      </p>
                      <p className="font-[var(--font-display)] text-[24px] font-semibold text-[#011845]">
                        ₹{college.fees_ug_inr.toLocaleString()}/year
                      </p>
                    </div>
                  </div>
                  <Button href="/compare" variant="secondary" size="sm">
                    Compare Fees
                  </Button>
                </Card>
              )}

              {college.about && (
                <Card>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">
                    01 · Overview
                  </p>
                  <h2 className="mt-1 font-[var(--font-display)] text-[24px] font-semibold text-[#011845]">
                    About {college.name}
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#3a3f4a]">
                    {college.about}
                  </p>
                </Card>
              )}

              {college.courses && college.courses.length > 0 && (
                <Card>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">
                    02 · Programs
                  </p>
                  <h2 className="mt-1 font-[var(--font-display)] text-[24px] font-semibold text-[#011845]">
                    Courses Offered ({college.courses.length})
                  </h2>
                  <div className="mt-5 divide-y divide-[#e4e4e4] border-t border-[#e4e4e4]">
                    {college.courses.map((course, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <h3 className="text-[16px] font-semibold text-[#011845]">
                            {course.name}
                          </h3>
                          {course.duration && (
                            <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#52525c]">
                              <ClockIcon size={13} className="text-[#004ce5]" />
                              Duration: {course.duration}
                            </p>
                          )}
                        </div>
                        {course.fees && (
                          <div className="text-left sm:text-right">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#616161]">
                              Fees
                            </p>
                            <p className="text-[15px] font-semibold text-[#004ce5]">
                              ₹{course.fees.toLocaleString()}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-[88px]">
              <Card className="border-t-4 border-t-[#004ce5]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#004ce5]">
                  Free Inquiry Desk
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">
                  Ask About {college.name}
                </h2>
                <p className="mt-1 mb-5 text-[13px] text-[#52525c]">
                  Get fee breakdowns, cutoffs, and admission support.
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
