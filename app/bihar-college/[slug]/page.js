"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SITE } from "@/lib/site";
import { formatCollegeName, resolveDisplayCode } from "@/lib/format-college-name";
import { Container, Badge, Button, Card, Skeleton, Tabs } from "../../components/ui";
import {
  ChevronLeftIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
} from "../../components/ui/Icons";

export default function BiharCollegeDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/bihar-college/${slug}`)
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        const item = data && !data.error ? data : null;
        setCollege(item);
        if (item) {
          const name = formatCollegeName(item.CollegeName).name;
          document.title = `${name} — BSCC | ${SITE.name}`;
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-white py-12">
        <Container className="space-y-5">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-64 w-full" />
        </Container>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="bg-[#f8fafc] py-20 text-center">
        <Container size="narrow">
          <h1 className="font-display text-[28px] font-extrabold text-[#0f172a]">
            BSCC college not found.
          </h1>
          <Button href="/bihar-credit-card" variant="primary" className="mt-6">
            Back to BSCC directory
          </Button>
        </Container>
      </div>
    );
  }

  const formatted = formatCollegeName(college.CollegeName);
  const displayCode = resolveDisplayCode(formatted.code, college.collegeCode);
  const formattedUniversity = college.University
    ? formatCollegeName(college.University).name
    : "—";
  const typeLabel = college.InstituteType || college.college_type || "Private";
  const isGov = typeLabel.toLowerCase().includes("gov");

  const keyFacts = [
    { label: "Portal Code", value: displayCode, mono: true },
    { label: "Institution Name", value: formatted.name },
    { label: "University / Affiliation", value: formattedUniversity },
    { label: "District", value: college.DistrictName || "—" },
    { label: "State", value: college.State || "Bihar" },
    { label: "Pincode", value: college.Pincode || "—", mono: true },
    { label: "Institute Type", value: typeLabel },
    { label: "Accreditation", value: college.AccreditationType || "Not listed", mono: true },
    { label: "Valid Upto", value: college.AccreditationValidUpto || "—", mono: true },
    { label: "Status", value: college.Status || "Active" },
  ].filter((row) => row.value && row.value !== "Not Available");

  const tabs = [
    {
      id: "overview",
      label: "Key Facts",
      content: (
        <div className="overflow-x-auto border border-[#e2e8f0] bg-white">
          <table className="w-full border-collapse text-left text-[14px]">
            <tbody className="divide-y divide-[#e2e8f0]">
              {keyFacts.map((row) => (
                <tr key={row.label}>
                  <th className="w-48 sm:w-56 bg-[#f8fafc] px-4 py-3 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#475569]">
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
            </tbody>
          </table>
        </div>
      ),
    },
    {
      id: "bscc",
      label: "BSCC Loan Notes",
      content: (
        <Card tone="navy" className="space-y-4">
          <Badge tone="amber-dark">BSCC Eligible</Badge>
          <h2 className="font-display text-[21px] font-bold text-white">
            Eligible under Bihar Student Credit Card dataset
          </h2>
          <p className="text-[14.5px] leading-[1.6] text-[#cbd5e1]">
            Verify active course approval, fee limits, and document submission
            dates directly on the MNSSBY portal before submitting a loan
            application.
          </p>
          <Button href="/bihar-credit-card" variant="primary" size="md">
            View document checklist
          </Button>
        </Card>
      ),
    },
    {
      id: "contact",
      label: "Contact",
      content: (
        <Card tone="white" className="space-y-4">
          {college.InstituteEmail && (
            <p className="flex flex-wrap items-center gap-2 text-[14px]">
              <MailIcon size={15} className="text-[#475569]" />
              <strong className="text-[#0f172a]">Institute email:</strong>
              <a
                href={`mailto:${college.InstituteEmail}`}
                className="font-medium text-[#1d4ed8] hover:underline break-all"
              >
                {college.InstituteEmail}
              </a>
            </p>
          )}
          <div className="border-t border-[#e2e8f0] pt-4 space-y-1.5 text-[14px] text-[#475569]">
            <p className="font-semibold text-[#0f172a]">CourseAdmission BSCC Helpdesk</p>
            <p className="flex items-center gap-2">
              <PhoneIcon size={14} />
              <a href={SITE.phoneHref} className="font-mono-num font-semibold text-[#0f172a] hover:text-[#1d4ed8]">
                {SITE.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="text-[#1d4ed8] hover:underline">
                {SITE.email}
              </a>
            </p>
          </div>
        </Card>
      ),
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-[#0f172a] py-10 sm:py-12 text-white border-b border-white/10">
        <Container>
          <Link
            href="/bihar-credit-card"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#93c5fd] hover:text-white"
          >
            <ChevronLeftIcon size={14} />
            Back to BSCC Directory
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge tone="amber-dark">BSCC Eligible</Badge>
            {displayCode && (
              <span className="inline-flex items-center rounded-[6px] border border-white/25 bg-white/10 px-2.5 py-1 font-mono-num text-[11.5px] font-semibold text-white">
                CODE: {displayCode}
              </span>
            )}
            <Badge tone={isGov ? "success" : "outline-light"}>{typeLabel}</Badge>
          </div>

          <h1 className="mt-3 font-display text-[clamp(1.65rem,3.2vw,2.5rem)] font-extrabold leading-[1.15] text-white break-words">
            {formatted.name}
          </h1>

          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-[#cbd5e1]">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon size={14} />
              {[college.DistrictName, college.State].filter(Boolean).join(", ")}
            </span>
            {college.University && <span>{formattedUniversity}</span>}
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <Tabs items={tabs} label="BSCC institution details" />
        </Container>
      </section>
    </div>
  );
}
