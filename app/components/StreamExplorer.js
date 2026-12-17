"use client";

import Link from "next/link";
import { Tabs, Button, Badge, Card } from "./ui";
import { ArrowRightIcon, MapPinIcon, BuildingIcon } from "./ui/Icons";

export default function StreamExplorer({ streamPanels = [] }) {
  if (!streamPanels.length) return null;

  const items = streamPanels.map((panel) => ({
    id: panel.key,
    label: panel.name,
    content: (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Summary Card */}
        <Card tone="paper" className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge tone="teal">{panel.count.toLocaleString()} institutions</Badge>
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: panel.color }}
                aria-hidden="true"
              />
            </div>

            <div>
              <h3 className="font-[var(--font-display)] text-[24px] font-semibold text-[#162120]">
                {panel.name} Colleges
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4b5856]">
                {panel.summary}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-3 border-t border-[#e3ddd1] pt-4 text-[13.5px]">
              <div>
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                  Relevant Entrance Exams
                </dt>
                <dd className="mt-0.5 font-medium text-[#162120]">{panel.exams}</dd>
              </div>
              {panel.feeRangeLabel && (
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#62706e]">
                    Typical UG Annual Tuition (from listed DB fees)
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0f5c56]">
                    {panel.feeRangeLabel}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              href={`/colleges?stream=${encodeURIComponent(panel.name)}`}
              variant="primary"
              size="md"
            >
              View colleges
              <ArrowRightIcon size={14} />
            </Button>
            <Button
              href={`/counselling?stream=${encodeURIComponent(panel.name)}`}
              variant="secondary"
              size="md"
            >
              Talk to a counsellor
            </Button>
          </div>
        </Card>

        {/* Right Representative Colleges from DB */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {panel.colleges.map((college) => (
            <Link
              key={college.id || college.slug}
              href={`/colleges/${college.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-[#e3ddd1] bg-white p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#0f5c56]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    tone={
                      college.type?.toLowerCase().includes("gov")
                        ? "success"
                        : "teal"
                    }
                  >
                    <BuildingIcon size={12} />
                    {college.type || "College"}
                  </Badge>
                  {college.bsccEligible && (
                    <Badge tone="marigold">BSCC</Badge>
                  )}
                </div>
                <h4 className="mt-3 text-[15.5px] font-semibold leading-[1.35] text-[#162120] group-hover:text-[#0f5c56] transition-colors line-clamp-2">
                  {college.name}
                </h4>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#e3ddd1] pt-3 text-[12.5px] text-[#4b5856]">
                <span className="flex items-center gap-1.5 truncate">
                  <MapPinIcon size={13} className="shrink-0 text-[#0f5c56]" />
                  <span className="truncate">
                    {college.city ? `${college.city}, ` : ""}
                    {college.state}
                  </span>
                </span>
                <span className="shrink-0 font-semibold text-[#0f5c56]">
                  View →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    ),
  }));

  return <Tabs items={items} label="Explore colleges by stream" />;
}
