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
    <div className="bg-white py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e4e4e4] pb-6">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:underline"
            >
              <ChevronLeftIcon size={14} /> Admin Console
            </Link>
            <h1 className="mt-2 font-[var(--font-display)] text-[28px] font-semibold text-[#011845]">
              Student Signups
            </h1>
            <p className="mt-1 text-[14px] text-[#52525c]">
              Total: <strong className="text-[#011845]">{leads.length}</strong> students have signed up
            </p>
          </div>
          <Button href="/admin" variant="secondary" size="sm">
            Full Leads Table
          </Button>
        </div>

        {loading ? (
          <TableSkeleton rows={6} />
        ) : leads.length === 0 ? (
          <div className="border border-[#e4e4e4] bg-[#fafaf9] p-12 text-center text-[#52525c]">
            No signups yet. Ask students to sign up!
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#e4e4e4]">
            <table className="w-full min-w-[680px] border-collapse bg-white text-left text-[13px]">
              <thead>
                <tr className="bg-[#011845] text-white text-[11px] uppercase tracking-[0.06em]">
                  <th className="p-3.5">Name</th>
                  <th className="p-3.5">Phone</th>
                  <th className="p-3.5">Course/Stream</th>
                  <th className="p-3.5">Email/Password</th>
                  <th className="p-3.5">Signup Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e4e4]">
                {leads.map((lead, idx) => (
                  <tr key={idx} className="hover:bg-[#fafaf9]">
                    <td className="p-3.5 font-semibold text-[#011845]">{lead.name}</td>
                    <td className="p-3.5 font-[var(--font-mono)] text-[12px]">{lead.phone}</td>
                    <td className="p-3.5 text-[#52525c]">{lead.stream || "-"}</td>
                    <td className="p-3.5 text-[12px] text-[#52525c]">
                      {lead.message?.substring(0, 60)}...
                    </td>
                    <td className="p-3.5 whitespace-nowrap text-[#616161]">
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
