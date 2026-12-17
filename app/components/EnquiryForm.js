"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Button, Input, Select, Card } from "./ui";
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
  title = "Get free admission guidance",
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
      <Card tone="ice" id={compact ? undefined : "enquiry"} className="text-center">
        <CheckCircleIcon size={30} className="mx-auto text-[#166534]" />
        <h3 className="mt-2 font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">
          Thank you!
        </h3>
        <p className="mt-1 text-[14px] text-[#4b5856]">
          Our counsellor will contact you {SITE.callbackPromise}.
        </p>
      </Card>
    );
  }

  return (
    <Card id={compact ? undefined : "enquiry"} className="border-t-4 border-t-[#0f5c56]">
      <form onSubmit={submit} className="space-y-3.5" noValidate>
        <div>
          <h2 className="font-[var(--font-display)] text-[21px] font-semibold text-[#162120]">
            {title}
          </h2>
          <p className="mt-1 text-[13.5px] text-[#4b5856]">
            Fill in your details. A counsellor will call you {SITE.callbackPromise}.
          </p>
        </div>

        <Input
          name="name"
          placeholder="Full name *"
          required
          value={f.name}
          onChange={set("name")}
          autoComplete="name"
        />
        <Input
          name="phone"
          placeholder="Mobile number (10 digits) *"
          required
          inputMode="numeric"
          maxLength={10}
          value={f.phone}
          onChange={(e) => setF({ ...f, phone: e.target.value.replace(/\D/g, "") })}
          autoComplete="tel-national"
        />
        <Select name="course" required value={f.course} onChange={set("course")}>
          <option value="">Select course *</option>
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        {!compact && (
          <Input
            name="college"
            placeholder="Interested college (optional)"
            value={f.college}
            onChange={set("college")}
          />
        )}
        {!compact && (
          <Select name="budget" value={f.budget} onChange={set("budget")}>
            <option value="">Budget per year (optional)</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Select>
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
        <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#4b5856] cursor-pointer">
          <input
            type="checkbox"
            checked={f.consent}
            onChange={set("consent")}
            className="mt-0.5 h-4 w-4 accent-[#0f5c56]"
          />
          <span>
            I agree to be contacted by {SITE.name} and accept the{" "}
            <Link href="/privacy-policy" className="font-medium text-[#0f5c56] underline">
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
          {busy ? "Submitting..." : "Get free counselling"}
          {!busy && <ArrowRightIcon size={15} />}
        </Button>
      </form>
    </Card>
  );
}
