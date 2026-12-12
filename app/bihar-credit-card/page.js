"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function BiharCreditCardPage() {
  const [colleges, setColleges] = useState([]);
  const [filteredColleges, setFilteredColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(true);
  const [showColleges, setShowColleges] = useState(true);
  const [states, setStates] = useState([]);
  const [types, setTypes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    fetch("/api/bihar-eligible-colleges")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setColleges(data);
          setFilteredColleges(data);
          const uniqueStates = [...new Set(data.map((c) => c.State).filter(Boolean))].sort();
          setStates(uniqueStates);
          const uniqueTypes = [...new Set(data.map((c) => c["Institute Type"]).filter(Boolean))].sort();
          setTypes(uniqueTypes);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let filtered = colleges;
    if (searchTerm) {
      filtered = filtered.filter((c) => 
        c["College Name"]?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedState) {
      filtered = filtered.filter((c) => c.State === selectedState);
    }
    if (selectedType) {
      filtered = filtered.filter((c) => c["Institute Type"] === selectedType);
    }
    setFilteredColleges(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedState, selectedType, colleges]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedState("");
    setSelectedType("");
  };

  const totalPages = Math.ceil(filteredColleges.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedColleges = filteredColleges.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px", textAlign: "center" }}>
        <Link href="/" style={{ color: "#3b82f6", textDecoration: "none", display: "inline-block", marginBottom: "20px" }}>← Back to Home</Link>
        <div style={{ marginTop: "50px" }}>
          <div style={{ display: "inline-block", width: "40px", height: "40px", border: "4px solid #e5e7eb", borderTop: "4px solid #16a34a", borderRadius: "50%", animation: "spin 1s linear infinite" }}></div>
          <p style={{ marginTop: "20px", color: "#6b7280" }}>Loading colleges...</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px", paddingTop: "20px" }}>
      <Link href="/" style={{ color: "#3b82f6", textDecoration: "none", display: "inline-block", marginBottom: "16px", fontSize: "14px" }}>← Back to Home</Link>

      {/* Hero Section - Responsive */}
      <div style={{ background: "linear-gradient(135deg, #6b21a5, #9333ea)", color: "white", padding: "24px 16px", borderRadius: "16px", textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "clamp(22px, 5vw, 32px)", fontWeight: "bold", marginBottom: "8px" }}>Bihar Credit Card Scheme</h1>
        <p style={{ fontSize: "clamp(14px, 4vw, 18px)", opacity: 0.9, marginBottom: "4px" }}>Eligible Colleges List</p>
        <p style={{ fontSize: "clamp(20px, 6vw, 28px)", fontWeight: "bold", marginBottom: "16px" }}>{filteredColleges.length.toLocaleString()}+ Colleges</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", marginBottom: "20px" }}>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "6px 12px", borderRadius: "40px", fontSize: "12px" }}>💰 Up to ₹4 lakhs</span>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "6px 12px", borderRadius: "40px", fontSize: "12px" }}>✨ 0% Interest</span>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "6px 12px", borderRadius: "40px", fontSize: "12px" }}>📋 No Collateral</span>
        </div>
        <a href="https://biharcreditcard.in" target="_blank" rel="noopener noreferrer" style={{ background: "white", color: "#6b21a5", padding: "10px 24px", borderRadius: "40px", fontWeight: "bold", textDecoration: "none", display: "inline-block", fontSize: "14px" }}>Apply Now →</a>
      </div>

      {/* Section 8: Eligible Colleges - MOVED TO TOP */}
      <div style={{ background: "#f0fdf4", padding: "16px", borderRadius: "12px", marginBottom: "20px", borderLeft: "4px solid #16a34a" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
          <h2 style={{ color: "#15803d", fontSize: "clamp(18px, 5vw, 22px)", fontWeight: "bold", margin: 0 }}>8. Eligible Colleges Across India ({filteredColleges.length})</h2>
          <button onClick={() => setShowColleges(!showColleges)} style={{ padding: "10px 20px", background: "#16a34a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", fontSize: "14px", minHeight: "44px" }}>{showColleges ? "Hide Colleges" : "Show Colleges"}</button>
        </div>

        {showColleges && (
          <div>
            {/* Search Filters - Responsive Stack on Mobile */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <input type="text" placeholder="🔍 Search college..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "8px", flex: 1, minWidth: "200px", fontSize: "14px", minHeight: "44px" }} />
                <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "white", flex: 1, minWidth: "150px", fontSize: "14px", minHeight: "44px" }}><option value="">📌 All States ({states.length})</option>{states.map((s) => <option key={s} value={s}>{s}</option>)}</select>
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)} style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "white", flex: 1, minWidth: "150px", fontSize: "14px", minHeight: "44px" }}><option value="">🏛️ All Types</option>{types.map((t) => <option key={t} value={t}>{t}</option>)}</select>
                <button onClick={clearFilters} style={{ padding: "12px 20px", background: "#6b7280", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", minHeight: "44px" }}>Clear</button>
              </div>
            </div>

            {/* College Grid - Responsive: 1 col mobile, 2 col tablet, 3 col desktop */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
              {paginatedColleges.map((college, idx) => (
                <div key={college.id || idx} style={{ border: "1px solid #e5e7eb", borderRadius: "12px", padding: "16px", backgroundColor: "white", transition: "box-shadow 0.2s" }}>
                  <h3 style={{ fontSize: "clamp(16px, 4vw, 18px)", fontWeight: "bold", color: "#1f2937", marginBottom: "8px" }}>{startIndex + idx + 1}. {college["College Name"] || "Unknown College"}</h3>
                  {college["University"] && <p style={{ margin: "6px 0", color: "#4b5563", fontSize: "13px" }}>🏛️ {college["University"]}</p>}
                  <p style={{ margin: "6px 0", color: "#4b5563", fontSize: "13px" }}>📍 {college["District Name"]}, {college.State || "Bihar"}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                    <span style={{ background: "#dbeafe", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold" }}>🏢 {college["Institute Type"] || "Private"}</span>
                    {college["Pincode"] && <span style={{ background: "#f3f4f6", padding: "4px 10px", borderRadius: "20px", fontSize: "11px" }}>📮 PIN: {college["Pincode"]}</span>}
                  </div>
                  <div style={{ marginTop: "12px", paddingTop: "10px", borderTop: "1px solid #e5e7eb" }}>
                    <a href={`/bihar-college/${college.slug || college.id}`} style={{ color: "#16a34a", textDecoration: "none", fontWeight: "bold", fontSize: "13px" }}>View Details →</a>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination - Mobile Friendly */}
            {totalPages > 1 && (
              <div style={{ marginTop: "24px" }}>
                <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
                  <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} style={{ padding: "10px 16px", background: currentPage === 1 ? "#9ca3af" : "#16a34a", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === 1 ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>First</button>
                  <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} style={{ padding: "10px 16px", background: currentPage === 1 ? "#9ca3af" : "#16a34a", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === 1 ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>Prev</button>
                  <span style={{ padding: "10px 16px", background: "#1e3a8a", color: "white", borderRadius: "8px", fontWeight: "bold", minWidth: "70px", textAlign: "center", fontSize: "14px" }}>{currentPage} / {totalPages}</span>
                  <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} style={{ padding: "10px 16px", background: currentPage === totalPages ? "#9ca3af" : "#16a34a", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === totalPages ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>Next</button>
                  <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} style={{ padding: "10px 16px", background: currentPage === totalPages ? "#9ca3af" : "#16a34a", color: "white", border: "none", borderRadius: "8px", cursor: currentPage === totalPages ? "not-allowed" : "pointer", fontWeight: "bold", minHeight: "44px", fontSize: "14px" }}>Last</button>
                </div>
                <p style={{ fontSize: "12px", marginTop: "12px", textAlign: "center", color: "#6b7280" }}>Showing {paginatedColleges.length} of {filteredColleges.length} colleges</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Scheme Sections 1-7 - Responsive */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Section 1 - Blue */}
        <div style={{ background: "#eff6ff", padding: "16px", borderRadius: "12px", borderLeft: "4px solid #2563eb" }}>
          <h2 style={{ color: "#1e40af", fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", marginBottom: "10px" }}>1. Scheme Overview</h2>
          <ul style={{ marginLeft: "16px", lineHeight: "1.7", fontSize: "clamp(13px, 4vw, 14px)" }}><li>💰 Loan Amount: Up to ₹4 lakhs</li><li>✨ Interest Rate: 0% (Government subsidized)</li><li>📋 No Collateral Required</li><li>✅ No Processing Fee</li><li>📅 Repayment after course completion + 1 year</li></ul>
        </div>

        {/* Section 2 - Purple */}
        <div style={{ background: "#f3e8ff", padding: "16px", borderRadius: "12px", borderLeft: "4px solid #9333ea" }}>
          <h2 style={{ color: "#6b21a5", fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", marginBottom: "10px" }}>2. How 0% Interest Works</h2>
          <p style={{ fontWeight: "bold", marginBottom: "8px", fontSize: "clamp(13px, 4vw, 14px)" }}>📘 Example: You take ₹3,00,000 loan for 4-year B.Tech</p>
          <ul style={{ marginLeft: "16px", lineHeight: "1.7", fontSize: "clamp(13px, 4vw, 14px)" }}><li>✅ You repay only ₹3,00,000 (No interest)</li><li>✅ Government pays interest to bank</li><li>✅ No EMI during course + 1 year after completion</li><li>✅ After holiday, repay in 7 years (approx ₹3,571/month)</li></ul>
        </div>

        {/* Section 3 - Green */}
        <div style={{ background: "#dcfce7", padding: "16px", borderRadius: "12px", borderLeft: "4px solid #16a34a" }}>
          <h2 style={{ color: "#15803d", fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", marginBottom: "10px" }}>3. Category-wise Eligibility</h2>
          <ul style={{ marginLeft: "16px", lineHeight: "1.7", fontSize: "clamp(13px, 4vw, 14px)" }}><li><strong>📌 General:</strong> 50% marks, No income limit, Age 18-25</li><li><strong>📌 OBC:</strong> 45% marks, Income less than ₹3 lakhs, Age 18-25</li><li><strong>📌 SC/ST:</strong> 40% marks, Income less than ₹3 lakhs, Age 18-25</li><li><strong>📌 EWS:</strong> 50% marks, Income less than ₹3 lakhs, Age 18-25</li><li><strong>📌 Girls:</strong> 5% relaxation in marks, Age 18-25</li></ul>
        </div>

        {/* Section 4 - Orange */}
        <div style={{ background: "#ffedd5", padding: "16px", borderRadius: "12px", borderLeft: "4px solid #ea580c" }}>
          <h2 style={{ color: "#9a3412", fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", marginBottom: "10px" }}>4. How Academic Fee is Calculated</h2>
          <p style={{ fontWeight: "bold", marginBottom: "8px", fontSize: "clamp(13px, 4vw, 14px)" }}>📘 Example: College academic fee = ₹3,00,000 per year</p>
          <ul style={{ marginLeft: "16px", lineHeight: "1.7", fontSize: "clamp(13px, 4vw, 14px)" }}><li>🏫 Academic Fee: ₹3,00,000 (paid directly to college)</li><li>💻 Laptop/Books: Up to ₹50,000</li><li>🍽️ Hostel/Mess: Up to ₹60,000</li><li>🚗 Travel/Other: Up to ₹30,000</li><li><strong>✅ Total Eligible: ₹4,40,000 → Limited to ₹4,00,000</strong></li></ul>
        </div>

        {/* Section 5 - Red */}
        <div style={{ background: "#fee2e2", padding: "16px", borderRadius: "12px", borderLeft: "4px solid #dc2626" }}>
          <h2 style={{ color: "#b91c1c", fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", marginBottom: "10px" }}>5. Documents Required</h2>
          <ul style={{ marginLeft: "16px", lineHeight: "1.7", fontSize: "clamp(13px, 4vw, 14px)" }}><li><strong>📄 Common for All:</strong> Bihar Domicile, 10th & 12th Marksheets, Admission Letter, Aadhar Card, Photos, Bank Passbook</li><li><strong>📄 General:</strong> Income Certificate (for EWS)</li><li><strong>📄 OBC:</strong> OBC Non-Creamy Layer Certificate</li><li><strong>📄 SC/ST:</strong> Caste Certificate</li><li><strong>📄 EWS:</strong> EWS Certificate, Income Certificate</li><li><strong>📄 Girls:</strong> Birth Certificate, Parent Consent Letter</li></ul>
        </div>

        {/* Section 6 - Indigo */}
        <div style={{ background: "#e0e7ff", padding: "16px", borderRadius: "12px", borderLeft: "4px solid #4f46e5" }}>
          <h2 style={{ color: "#3730a3", fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", marginBottom: "10px" }}>6. Repayment Terms</h2>
          <p style={{ fontWeight: "bold", marginBottom: "8px", fontSize: "clamp(13px, 4vw, 14px)" }}>📘 Example: ₹3,00,000 loan for 4-year B.Tech</p>
          <ul style={{ marginLeft: "16px", lineHeight: "1.7", fontSize: "clamp(13px, 4vw, 14px)" }}><li>📅 Course Duration: 4 years → No EMI</li><li>📅 Moratorium: +1 year after course → No EMI</li><li>📅 Total Holiday: 5 years</li><li>📅 Repayment Period: 7 years after holiday</li><li>📅 Monthly EMI after 5 years: approx ₹3,571</li></ul>
        </div>

        {/* Section 7 - Pink */}
        <div style={{ background: "#fce7f3", padding: "16px", borderRadius: "12px", borderLeft: "4px solid #db2777" }}>
          <h2 style={{ color: "#be185d", fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", marginBottom: "10px" }}>7. How to Apply</h2>
          <ol style={{ marginLeft: "20px", lineHeight: "1.7", fontSize: "clamp(13px, 4vw, 14px)" }}><li>🌐 Visit biharcreditcard.in</li><li>📱 Register with mobile number and email</li><li>📝 Fill application form</li><li>📎 Upload documents</li><li>✅ Submit and get application number</li><li>📊 Track status online</li></ol>
        </div>
      </div>

      {/* Section 9: Need Help */}
      <div style={{ background: "#1e3a8a", padding: "20px", borderRadius: "12px", marginTop: "20px", textAlign: "center", color: "white" }}>
        <h2 style={{ color: "white", fontSize: "clamp(18px, 5vw, 22px)", fontWeight: "bold", marginBottom: "12px" }}>9. Need Help?</h2>
        <p style={{ margin: "6px 0", fontSize: "clamp(13px, 4vw, 14px)" }}>📞 Helpline: 1800-123-4567 (Toll Free)</p>
        <p style={{ margin: "6px 0", fontSize: "clamp(13px, 4vw, 14px)" }}>💬 WhatsApp: +91-8926078461</p>
        <p style={{ margin: "6px 0", fontSize: "clamp(13px, 4vw, 14px)" }}>📧 Email: support@biharcreditcard.in</p>
        <Link href="/colleges"><button style={{ marginTop: "16px", padding: "12px 24px", background: "white", color: "#1e3a8a", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", minHeight: "44px" }}>Explore All Colleges →</button></Link>
      </div>
    </div>
  );
}