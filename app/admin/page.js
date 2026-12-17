"use client";

import { useState, useEffect } from "react";
import { Container, Button, TableSkeleton } from "../components/ui";
import { DownloadIcon, PhoneIcon } from "../components/ui/Icons";

export default function AdminPage() {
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
        console.error(err);
        setLoading(false);
      });
  }, []);

  const exportToExcel = () => {
    const headers = ["Name", "Phone", "Course", "Message", "Date"];
    const rows = leads.map((lead) => [
      lead.name,
      lead.phone,
      lead.stream || "N/A",
      lead.message || "N/A",
      new Date(lead.createdAt).toLocaleString(),
    ]);
    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#faf7f2] py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e3ddd1] pb-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0f5c56]">
              Admin Console
            </p>
            <h1 className="mt-1 font-[var(--font-display)] text-[28px] sm:text-[32px] font-semibold text-[#162120]">
              Student Leads ({leads.length})
            </h1>
          </div>
          <Button onClick={exportToExcel} variant="success" size="md">
            <DownloadIcon size={15} />
            Export to CSV
          </Button>
        </div>

        {loading ? (
          <TableSkeleton rows={6} />
        ) : leads.length === 0 ? (
          <div className="rounded-xl border border-[#e3ddd1] bg-white p-12 text-center text-[#4b5856]">
            No leads yet. Submit a counselling form first.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#e3ddd1]">
            <table className="w-full min-w-[780px] border-collapse bg-white text-left text-[13.5px]">
              <thead>
                <tr className="bg-[#082e2b] text-white text-[11.5px] uppercase tracking-[0.06em]">
                  <th className="p-3.5">Name</th>
                  <th className="p-3.5">Phone</th>
                  <th className="p-3.5">Course</th>
                  <th className="p-3.5">Message</th>
                  <th className="p-3.5">Date</th>
                  <th className="p-3.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3ddd1]">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#faf7f2]">
                    <td className="p-3.5 font-semibold text-[#162120]">{lead.name}</td>
                    <td className="p-3.5 font-[var(--font-mono)] text-[12px]">{lead.phone}</td>
                    <td className="p-3.5 text-[#4b5856]">{lead.stream || "N/A"}</td>
                    <td className="p-3.5 max-w-[260px] text-[#4b5856]">{lead.message || "N/A"}</td>
                    <td className="p-3.5 whitespace-nowrap text-[#62706e]">
                      {new Date(lead.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <div className="flex gap-2">
                        <a
                          href={`tel:${lead.phone}`}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-md bg-[#0f5c56] px-3 text-[11.5px] font-semibold text-white hover:bg-[#0b4641]"
                        >
                          <PhoneIcon size={12} /> Call
                        </a>
                        <a
                          href={`https://wa.me/${lead.phone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center rounded-md bg-[#16a34a] px-3 text-[11.5px] font-semibold text-white hover:bg-[#15803d]"
                        >
                          WhatsApp
                        </a>
                      </div>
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
