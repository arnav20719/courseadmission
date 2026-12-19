"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Button, Input, Select, FieldLabel } from "./ui";
import { CheckCircleIcon, ArrowRightIcon } from "./ui/Icons";

const COURSES = [
  "Engineering (B.Tech)",
  "Medical (MBBS)",
  "Management (MBA/BBA)",
  "Computer Applications (BCA/MCA)",
  "Commerce (B.Com/M.Com)",
  "Arts (BA/MA)",
  "Law (LL.B)",
  "Pharmacy (B.Pharm)",
  "Agriculture (B.Sc)",
  "Nursing (B.Sc)",
  "Architecture (B.Arch)",
];

const BUDGETS = [
  "Under ₹50,000/year",
  "₹50,000 - ₹1,00,000/year",
  "₹1,00,000 - ₹2,00,000/year",
  "₹2,00,000 - ₹5,00,000/year",
  "Above ₹5,00,000/year",
  "Not sure / Any budget",
];

export default function EnquiryForm({
  source = "home",
  title = "Get free admission counselling",
  compact = false,
}) {
  const [f, setF] = useState({
    name: "",
    phone: "",
    course: "",
    college: "",
    budget: "",
    consent: false,
    website: "",
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  const set = (k) => (e) =>
    setF({
      ...f,
      [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });

  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (f.website) {
      setDone(true);
      return;
    }
    const cleanName = f.name.trim();
    if (cleanName.length < 3 || cleanName.length > 50 || !/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      return setErr("Enter a valid full name (3–50 letters).");
    }
    if (!/^\d{10}$/.test(f.phone)) {
      return setErr("Enter a valid 10-digit mobile number.");
    }
    if (!f.course) {
      return setErr("Please select an interested course.");
    }
    if (!f.consent) {
      return setErr("Please tick the consent box to continue.");
    }
    setBusy(true);
    try {
      const r = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: f.phone,
          stream: f.course,
          source,
          consent: true,
          message: `Interested college: ${f.college || "Not specified"}; Budget: ${f.budget || "Not specified"}`,
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok) {
        setDone(true);
      } else {
        setErr(d.error || "Something went wrong. Please try again.");
      }
    } catch {
      setErr("Network error. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div
        id={compact ? undefined : "enquiry"}
        role="status"
        className="overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white"
      >
        <div className="bg-[#0f172a] px-5 py-4 text-white">
          <h2 className="font-display text-[17px] font-bold">{title}</h2>
        </div>
        <div className="p-8 text-center">
          <CheckCircleIcon size={32} className="mx-auto text-[#166534]" />
          <h3 className="mt-3 font-display text-[20px] font-bold text-[#0f172a]">
            Request received
          </h3>
          <p className="mt-1.5 text-[14px] text-[#475569]">
            A counsellor will call you {SITE.callbackPromise} during {SITE.hours}.
          </p>
        </div>
      </div>
    );
  }

  const idPrefix = `ef-${source}`;

  return (
    <div
      id={compact ? undefined : "enquiry"}
      className="overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white"
    >
      <div className="bg-[#0f172a] px-5 py-4 text-white">
        <h2 className="font-display text-[17px] font-bold leading-snug text-white">
          {title}
        </h2>
        <p className="mt-1 text-[12.5px] text-[#cbd5e1]">
          Callback {SITE.callbackPromise} · No counselling fee
        </p>
      </div>

      <form onSubmit={submit} className="p-5 space-y-3.5" noValidate>
        <div>
          <FieldLabel htmlFor={`${idPrefix}-name`} required>
            Full name
          </FieldLabel>
          <Input
            id={`${idPrefix}-name`}
            name="name"
            placeholder="e.g. Rahul Kumar"
            required
            value={f.name}
            onChange={set("name")}
            autoComplete="name"
          />
        </div>

        <div>
          <FieldLabel htmlFor={`${idPrefix}-phone`} required>
            Mobile number
          </FieldLabel>
          <Input
            id={`${idPrefix}-phone`}
            name="phone"
            placeholder="10-digit Indian number"
            required
            inputMode="numeric"
            maxLength={10}
            value={f.phone}
            onChange={(e) => setF({ ...f, phone: e.target.value.replace(/\D/g, "") })}
            autoComplete="tel-national"
            className="font-mono-num"
          />
        </div>

        <div>
          <FieldLabel htmlFor={`${idPrefix}-course`} required>
            Interested course
          </FieldLabel>
          <Select
            id={`${idPrefix}-course`}
            name="course"
            required
            value={f.course}
            onChange={set("course")}
          >
            <option value="">Select course</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>

        {!compact && (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor={`${idPrefix}-college`}>
                Preferred college
              </FieldLabel>
              <Input
                id={`${idPrefix}-college`}
                name="college"
                placeholder="Optional"
                value={f.college}
                onChange={set("college")}
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${idPrefix}-budget`}>
                Annual budget
              </FieldLabel>
              <Select
                id={`${idPrefix}-budget`}
                name="budget"
                value={f.budget}
                onChange={set("budget")}
              >
                <option value="">Any budget</option>
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        )}

        <input
          className="sr-only"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          name="website"
          value={f.website}
          onChange={set("website")}
        />

        <label className="flex items-start gap-2.5 pt-0.5 text-[12.5px] leading-[1.45] text-[#475569] cursor-pointer">
          <input
            type="checkbox"
            checked={f.consent}
            onChange={set("consent")}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#1d4ed8]"
          />
          <span>
            I agree to be contacted by {SITE.name} and accept the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-[#1d4ed8] underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        {err && (
          <p role="alert" className="text-[13px] font-medium text-[#b91c1c]">
            {err}
          </p>
        )}

        <Button type="submit" disabled={busy} variant="primary" size="lg" fullWidth>
          {busy ? "Submitting..." : "Request free callback"}
          {!busy && <ArrowRightIcon size={15} />}
        </Button>
      </form>
    </div>
  );
}
