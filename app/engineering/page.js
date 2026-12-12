"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function EngineeringPage() {
  const [colleges, setColleges] = useState([]);
  const [filteredColleges, setFilteredColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [loading, setLoading] = useState(true);
  const [states, setStates] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    setLoading(true);
    fetch("/api/bihar-eligible-colleges")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const engineeringColleges = data.filter((college) => {
            const name = (college["College Name"] || "").toLowerCase();
            const type = (college["Institute Type"] || "").toLowerCase();
            return name.includes("engineer") || name.includes("polytechnic") || name.includes("technology") || name.includes("technical") || type === "engineering";
          });
          setColleges(engineeringColleges);
          setFilteredColleges(engineeringColleges);
          const uniqueStates = [...new Set(engineeringColleges.map((c) => c.State).filter(Boolean))].sort();
          setStates(uniqueStates);
        }
        setLoading(false);
      })
      .catch((err) => { console.error(err); setLoading(false); });
  }, []);

  useEffect(() => {
    let filtered = colleges;
    if (searchTerm) filtered = filtered.filter((c) => (c["College Name"])?.toLowerCase().includes(searchTerm.toLowerCase()));
    if (selectedState) filtered = filtered.filter((c) => c.State === selectedState);
    setFilteredColleges(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedState, colleges]);

  const clearFilters = () => { setSearchTerm(""); setSelectedState(""); };
  const totalPages = Math.ceil(filteredColleges.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedColleges = filteredColleges.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px", textAlign: "center" }}>
        <Link href="/" style={{ color: "#3b82f6", textDecoration: "none", display: "inline-block", marginBottom: "20px" }}>← Back to Home</Link>
        <div style={{ marginTop: "50px" }}>
          <div style={{ display: "inline-block", width: "40px", height: "40px", border: "4px solid #e5e7eb", borderTop: "4px solid #2563eb", borderRadius: "50%", animation: "spin 1s linear infinite" }}></div>
          <p style={{ marginTop: "20px", color: "#6b7280" }}>Loading engineering colleges...</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px", paddingTop: "20px" }}>
      <Link href="/" style={{ color: "#3b82f6", textDecoration: "none", display: "inline-block", marginBottom: "16px", fontSize: "14px" }}>← Back to Home</Link>

      <div style={{ background: "linear-gradient(135deg, #1e3a8a, #2563eb)", color: "white", padding: "24px 16px", borderRadius: "16px", textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "clamp(22px, 5vw, 32px)", fontWeight: "bold", marginBottom: "8px" }}>Engineering Colleges</h1>
        <p style={{ fontSize: "clamp(28px, 8vw, 42px)", fontWeight: "bold", marginBottom: "8px" }}>{filteredColleges.length}+</p>
        <p style={{ fontSize: "clamp(14px, 4vw, 16px)" }}>Engineering Colleges in India</p>
      </div>

      {/* Search and Filters - Responsive */}
      <div style={{ background: "#f0fdf4", padding: "16px", borderRadius: "12px", marginBottom: "20px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <input type="text" placeholder="🔍 Search engineering college..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "8px", flex: 1, minWidth: "200px", fontSize: "14px", minHeight: "44px" }} />
            <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "white", flex: 1, minWidth: "150px", fontSize: "14px", minHeight: "44px" }}><option value="">📌 All States ({states.length})</option>{states.map((s) => <option key={s} value={s}>{s}</option>)}</select>
            <button onClick={clearFilters} style={{ padding: "12px 20px", background: "#6b7280", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", minHeight: "44px" }}>Clear</button>
          </div>
        </div>
      </div>

      {/* College Grid - Responsive: 1 col mobile, 2 col tablet, 3 col desktop */}
      {paginatedColleges.length === 0 ? (
        <p>No engineering colleges found.</p>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
            {paginatedColleges.map((college, idx) => (
              <div key={college.id || idx} style={{ border: "1px solid #e5e7eb", borderRadius: "12px", padding: "16px", backgroundColor: "white", transition: "box-shadow 0.2s" }}>
                <h3 style={{ fontSize: "clamp(16px, 4vw, 18px)", fontWeight: "bold", color: "#1f2937", marginBottom: "8px" }}>{startIndex + idx + 1}. {college["College Name"] || "Unknown College"}</h3>
                {college["University"] && <p style={{ margin: "6px 0", color: "#4b5563", fontSize: "13px" }}>🏛️ {college["University"]}</p>}
                <p style={{ margin: "6px 0", color: "#4b5563", fontSize: "13px" }}>📍 {college["District Name"]}, {college.State || "Bihar"}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                  <span style={{ background: "#dbeafe", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold" }}>🎓 Engineering</span>
                  <span style={{ background: college["Institute Type"] === "Government" ? "#dcfce7" : "#fef3c7", padding: "4px 10px", borderRadius: "20px", fontSize: "11px" }}>🏢 {college["Institute Type"] || "Private"}</span>
                  {college["Pincode"] && <span style={{ background: "#f3f4f6", padding: "4px 10px", borderRadius: "20px", fontSize: "11px" }}>📮 PIN: {college["Pincode"]}</span>}
                </div>
                <div style={{ marginTop: "12px", paddingTop: "10px", borderTop: "1px solid #e5e7eb" }}>
                  <a href={`/bihar-college/${college.slug || college.id}`} style={{ color: "#2563eb", textDecoration: "none", fontWeight: "bold", fontSize: "13px" }}>View Details →</a>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination - Mobile Friendly */}
          {totalPages > 1 && (
            <div style={{ marginTop: "24px" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
                <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} style={{ padding: "10px 16px", background: currentPage === 1 ? "#9ca3af" : "#2563eb", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === 1 ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>First</button>
                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} style={{ padding: "10px 16px", background: currentPage === 1 ? "#9ca3af" : "#2563eb", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === 1 ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>Prev</button>
                <span style={{ padding: "10px 16px", background: "#1e3a8a", color: "white", borderRadius: "8px", fontWeight: "bold", minWidth: "70px", textAlign: "center", fontSize: "14px" }}>{currentPage} / {totalPages}</span>
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} style={{ padding: "10px 16px", background: currentPage === totalPages ? "#9ca3af" : "#2563eb", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === totalPages ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>Next</button>
                <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} style={{ padding: "10px 16px", background: currentPage === totalPages ? "#9ca3af" : "#2563eb", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === totalPages ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>Last</button>
              </div>
              <p style={{ fontSize: "12px", marginTop: "12px", textAlign: "center", color: "#6b7280" }}>Showing {paginatedColleges.length} of {filteredColleges.length} engineering colleges</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}