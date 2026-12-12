"use client";
import { useState } from "react";
import h from "../home.module.css";
import { SITE } from "@/lib/site";

const COURSES = ["Engineering (B.Tech)", "Medical (MBBS)", "Management (MBA/BBA)", "Computer Applications (BCA/MCA)", "Commerce (B.Com/M.Com)", "Arts (BA/MA)", "Law (LL.B)", "Pharmacy (B.Pharm)", "Agriculture (B.Sc)", "Nursing (B.Sc)", "Architecture (B.Arch)"];
const BUDGETS = ["Under ₹50,000/year", "₹50,000 - ₹1,00,000/year", "₹1,00,000 - ₹2,00,000/year", "₹2,00,000 - ₹5,00,000/year", "Above ₹5,00,000/year", "Not sure / Any budget"];

export default function EnquiryForm({ source = "home", title = "Get free admission guidance", compact = false }) {
  const [f, setF] = useState({ name: "", phone: "", course: "", college: "", budget: "", consent: false, website: "" });
  const [busy, setBusy] = useState(false), [done, setDone] = useState(false), [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function submit(e) {
    e.preventDefault(); setErr("");
    if (f.website) { setDone(true); return; } // honeypot
    if (!/^[6-9]\d{9}$/.test(f.phone)) return setErr("Enter a valid 10-digit mobile number.");
    if (!f.consent) return setErr("Please tick the consent box to continue.");
    setBusy(true);
    try {
      const r = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: f.name, phone: f.phone, stream: f.course, source, consent: true,
        message: `Interested college: ${f.college || "Not specified"}; Budget: ${f.budget || "Not specified"}` }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) setDone(true); else setErr(d.error || "Something went wrong. Please try again.");
    } catch { setErr("Network error. Please check your connection and try again."); }
    setBusy(false);
  }

  if (done) return (
    <div className={h.formCard} id={compact ? undefined : "enquiry"}>
      <div className={h.thanks}><b>Thank you!</b><p>Our counsellor will contact you {SITE.callbackPromise}.</p></div>
    </div>);

  return (
    <form onSubmit={submit} className={h.formCard} id={compact ? undefined : "enquiry"} noValidate>
      <h2>{title}</h2>
      <p className={h.formSub}>Fill the form. A counsellor will call you {SITE.callbackPromise}.</p>
      <input className={h.field} name="name" placeholder="Full name *" required value={f.name} onChange={set("name")} autoComplete="name" />
      <input className={h.field} name="phone" placeholder="Mobile number (10 digits) *" required inputMode="numeric" maxLength={10} value={f.phone}
        onChange={(e) => setF({ ...f, phone: e.target.value.replace(/\D/g, "") })} autoComplete="tel-national" />
      <select className={h.field} name="course" required value={f.course} onChange={set("course")}>
        <option value="">Select course *</option>{COURSES.map((c) => <option key={c}>{c}</option>)}
      </select>
      {!compact && <input className={h.field} name="college" placeholder="Interested college (optional)" value={f.college} onChange={set("college")} />}
      {!compact && <select className={h.field} name="budget" value={f.budget} onChange={set("budget")}><option value="">Budget per year (optional)</option>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>}
      <input className={h.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={f.website} onChange={set("website")} />
      <label className={h.consent}><input type="checkbox" checked={f.consent} onChange={set("consent")} /> I agree to be contacted by {SITE.name} and accept the <a href="/privacy-policy">Privacy Policy</a>.</label>
      {err && <p className={h.err} role="alert">{err}</p>}
      <button className={h.submit} disabled={busy}>{busy ? "Submitting..." : "Get free counselling"}</button>
    </form>);
}