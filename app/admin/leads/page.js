"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Container, Button, TableSkeleton } from "../../components/ui";
import { ChevronLeftIcon } from "../../components/ui/Icons";

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leads")
      .then((res) => res.json())
      .then((data) => {
        setLeads(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-[#faf7f2] py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e3ddd1] pb-6">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0f5c56] hover:underline"
            >
              <ChevronLeftIcon size={14} /> Admin Console
            </Link>
            <h1 className="mt-2 font-[var(--font-display)] text-[28px] font-semibold text-[#162120]">
              Student Signups
            </h1>
            <p className="mt-1 text-[14px] text-[#4b5856]">
              Total: <strong className="text-[#162120]">{leads.length}</strong> students recorded
            </p>
          </div>
          <Button href="/admin" variant="secondary" size="sm">
            Full Leads Table
          </Button>
        </div>

        {loading ? (
          <TableSkeleton rows={6} />
        ) : leads.length === 0 ? (
          <div className="rounded-xl border border-[#e3ddd1] bg-white p-12 text-center text-[#4b5856]">
            No signups yet. Ask students to sign up!
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#e3ddd1]">
            <table className="w-full min-w-[680px] border-collapse bg-white text-left text-[13.5px]">
              <thead>
                <tr className="bg-[#082e2b] text-white text-[11.5px] uppercase tracking-[0.06em]">
                  <th className="p-3.5">Name</th>
                  <th className="p-3.5">Phone</th>
                  <th className="p-3.5">Course/Stream</th>
                  <th className="p-3.5">Details</th>
                  <th className="p-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3ddd1]">
                {leads.map((lead, idx) => (
                  <tr key={lead.id || idx} className="hover:bg-[#faf7f2]">
                    <td className="p-3.5 font-semibold text-[#162120]">{lead.name}</td>
                    <td className="p-3.5 font-[var(--font-mono)] text-[12px]">{lead.phone}</td>
                    <td className="p-3.5 text-[#4b5856]">{lead.stream || "-"}</td>
                    <td className="p-3.5 text-[12.5px] text-[#4b5856]">
                      {lead.message ? `${lead.message.substring(0, 60)}...` : "—"}
                    </td>
                    <td className="p-3.5 whitespace-nowrap text-[#62706e]">
                      {new Date(lead.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Container>
    </div>
  );
}
