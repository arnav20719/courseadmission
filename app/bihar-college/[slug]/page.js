"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Container, Badge, Button, Card, Skeleton } from "../../components/ui";
import {
  ChevronLeftIcon,
  MapPinIcon,
  BuildingIcon,
  CheckCircleIcon,
  PhoneIcon,
  MailIcon,
} from "../../components/ui/Icons";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "details", label: "Details" },
  { id: "contact", label: "Contact" },
];

export default function BiharCollegeDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (slug) {
      fetch(`/api/bihar-college/${slug}`)
        .then(async (res) => {
          if (!res.ok) return null;
          return res.json();
        })
        .then((data) => {
          setCollege(data && !data.error ? data : null);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error:", err);
          setLoading(false);
        });
    }
  }, [slug]);

  if (loading) {
    return (
      <Container className="py-14 space-y-6">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-12 w-2/3" />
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
        <Button href="/bihar-credit-card" variant="primary" className="mt-6">
          Back to Bihar Credit Card
        </Button>
      </Container>
    );
  }

  const isGov = (college.college_type || college.InstituteType || "").includes("Government");

  return (
    <div className="bg-[#faf7f2]">
      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-10 sm:py-14">
        <Container>
          <Link
            href="/bihar-credit-card"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f5c56] hover:underline"
          >
            <ChevronLeftIcon size={15} />
            Back to Bihar Credit Card Colleges
          </Link>

          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.15] text-[#162120]">
            {college.CollegeName}
          </h1>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Badge tone="blue">
              <MapPinIcon size={13} />
              {college.DistrictName || "Bihar"}
            </Badge>
            <Badge tone={isGov ? "success" : "warning"}>
              <BuildingIcon size={13} />
              {college.college_type || college.InstituteType || "Private"}
            </Badge>
            <Badge tone="neutral">
              {college.University || "Affiliated University"}
            </Badge>
            {college.Status === "Active" && (
              <Badge tone="success">
                <CheckCircleIcon size={13} />
                Active
              </Badge>
            )}
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="College sections"
            className="mb-6 flex flex-wrap gap-2 border-b border-[#e3ddd1] pb-3"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] rounded-full border px-5 text-[13.5px] font-medium cursor-pointer transition-colors ${
                    active
                      ? "border-[#0f5c56] bg-[#0f5c56] text-white"
                      : "border-[#cbc3b3] bg-white text-[#4b5856] hover:border-[#0f5c56] hover:text-[#162120]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Card padding="p-6 sm:p-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                    About College
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#3a3f4a]">
                    {college.CollegeName} is located in {college.DistrictName || "Bihar"},{" "}
                    {college.State || "Bihar"}. It is a {college.college_type || "Private"}{" "}
                    institution.
                    {college.AccreditationType &&
                      ` Accredited by ${college.AccreditationType}.`}
                    {college.Status === "Active" &&
                      " The college is currently active and accepting admissions."}
                  </p>
                </div>

                <div>
                  <h2 className="mb-4 font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                    Key Information
                  </h2>
                  <div className="overflow-x-auto border border-[#e4e4e4]">
                    <table className="w-full border-collapse text-left text-[14px]">
                      <tbody className="divide-y divide-[#e4e4e4]">
                        <tr>
                          <th className="w-48 bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            College Name
                          </th>
                          <td className="p-3.5 text-[#121212]">{college.CollegeName}</td>
                        </tr>
                        <tr>
                          <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            University
                          </th>
                          <td className="p-3.5 text-[#121212]">{college.University || "N/A"}</td>
                        </tr>
                        <tr>
                          <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            District
                          </th>
                          <td className="p-3.5 text-[#121212]">{college.DistrictName || "N/A"}</td>
                        </tr>
                        <tr>
                          <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            State
                          </th>
                          <td className="p-3.5 text-[#121212]">{college.State || "Bihar"}</td>
                        </tr>
                        <tr>
                          <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            Institute Type
                          </th>
                          <td className="p-3.5">
                            <Badge tone={isGov ? "success" : "warning"}>
                              {college.InstituteType || college.college_type || "Private"}
                            </Badge>
                          </td>
                        </tr>
                        <tr>
                          <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            Status
                          </th>
                          <td className="p-3.5">
                            <Badge tone="success">{college.Status || "Active"}</Badge>
                          </td>
                        </tr>
                        {college.Pincode && (
                          <tr>
                            <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                              Pincode
                            </th>
                            <td className="p-3.5 text-[#121212]">{college.Pincode}</td>
                          </tr>
                        )}
                        {college.AccreditationType && (
                          <tr>
                            <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                              Accreditation
                            </th>
                            <td className="p-3.5 text-[#121212]">
                              {college.AccreditationType}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "details" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-[var(--font-display)] text-[22px] font-semibold text-[#011845]">
                    Courses &amp; Programs
                  </h2>
                  <p className="mt-3 text-[15px] text-[#3a3f4a]">
                    This college offers various undergraduate and postgraduate programs.
                  </p>
                  <p className="mt-2 text-[14px] text-[#616161]">
                    For detailed course information, please contact the college directly.
                  </p>
                </div>

                <div className="border border-[#bbf7d0] bg-[#dcfce7]/50 p-6">
                  <h3 className="flex items-center gap-2 text-[17px] font-semibold text-[#006624]">
                    <CheckCircleIcon size={18} />
                    Bihar Credit Card Eligibility
                  </h3>
                  <p className="mt-2 text-[14px] text-[#14532d]">
                    This college is eligible for the{" "}
                    <strong>Bihar Student Credit Card Scheme</strong>. Students can
                    avail education loan support up to ₹4 lakhs at 0% interest.
                  </p>
                  <Button href="/bihar-credit-card" variant="primary" size="sm" className="mt-4">
                    Learn More About Bihar Credit Card
                  </Button>
                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div className="space-y-8">
                <div className="overflow-x-auto border border-[#e4e4e4]">
                  <table className="w-full border-collapse text-left text-[14px]">
                    <tbody className="divide-y divide-[#e4e4e4]">
                      <tr>
                        <th className="w-48 bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                          College Name
                        </th>
                        <td className="p-3.5">{college.CollegeName}</td>
                      </tr>
                      {college.InstituteEmail && (
                        <tr>
                          <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            Email
                          </th>
                          <td className="p-3.5">
                            <a
                              href={`mailto:${college.InstituteEmail}`}
                              className="inline-flex items-center gap-1.5 text-[#004ce5] hover:underline"
                            >
                              <MailIcon size={14} />
                              {college.InstituteEmail}
                            </a>
                          </td>
                        </tr>
                      )}
                      <tr>
                        <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                          District
                        </th>
                        <td className="p-3.5">{college.DistrictName || "N/A"}</td>
                      </tr>
                      {college.Pincode && (
                        <tr>
                          <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                            Pincode
                          </th>
                          <td className="p-3.5">{college.Pincode}</td>
                        </tr>
                      )}
                      <tr>
                        <th className="bg-[#fafaf9] p-3.5 font-semibold text-[#011845]">
                          State
                        </th>
                        <td className="p-3.5">{college.State || "Bihar"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="rounded-xl border border-[#b7ddd6] bg-[#e4f2ef] p-6 text-center">
                  <h3 className="font-[var(--font-display)] text-[20px] font-semibold text-[#082e2b]">
                    Need Guidance?
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-2 text-[14px] text-[#082e2b]">
                    <PhoneIcon size={14} className="text-[#0f5c56]" />
                    Admissions Desk: <strong>+91-8809976942</strong>
                  </p>
                  <p className="mt-1 text-[14px] text-[#4b5856]">
                    Email: <strong>rgarnaveducons@gmail.com</strong>
                  </p>
                  <div className="mt-4">
                    <Button href="/bihar-credit-card" variant="primary" size="md">
                      Browse All BSCC Colleges
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </Container>
      </section>
    </div>
  );
}
