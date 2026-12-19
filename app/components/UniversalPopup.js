"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Modal, Button, Input, FieldLabel, FieldError } from "./ui";
import {
  LockIcon,
  ArrowRightIcon,
  ShieldIcon,
  CheckCircleIcon,
} from "./ui/Icons";

const COURSE_OPTIONS = [
  { value: "Engineering (B.Tech)", label: "Engineering (B.Tech)" },
  { value: "Medical (MBBS)", label: "Medical (MBBS)" },
  { value: "Management (MBA/BBA)", label: "Management (MBA / BBA)" },
  { value: "Computer Applications (BCA/MCA)", label: "BCA / MCA" },
  { value: "Commerce (B.Com/M.Com)", label: "Commerce (B.Com)" },
  { value: "Arts (BA/MA)", label: "Arts (BA / MA)" },
  { value: "Law (LL.B)", label: "Law (LL.B)" },
  { value: "Pharmacy (B.Pharm)", label: "Pharmacy (B.Pharm)" },
];

function extractTargetLabel(link, href) {
  if (href?.includes("/engineering")) return "Engineering (B.Tech / BE) Colleges";
  if (href?.includes("/medical")) return "Medical (MBBS / BDS) Colleges";

  const heading = link.querySelector("h2, h3");
  const rawText = (heading?.innerText || link.getAttribute("aria-label") || link.innerText || "")
    .replace(/\s+/g, " ")
    .trim();

  if (!rawText) return "this college";
  if (rawText.length > 72) return `${rawText.slice(0, 69).trim()}...`;
  return rawText;
}

function inferCourseFromContext(href, label) {
  const combined = `${href || ""} ${label || ""}`.toLowerCase();
  if (combined.includes("/engineering") || combined.includes("b.tech")) {
    return "Engineering (B.Tech)";
  }
  if (combined.includes("/medical") || combined.includes("mbbs")) {
    return "Medical (MBBS)";
  }
  if (combined.includes("mba") || combined.includes("management")) {
    return "Management (MBA/BBA)";
  }
  if (combined.includes("bca") || combined.includes("mca")) {
    return "Computer Applications (BCA/MCA)";
  }
  if (combined.includes("pharma")) {
    return "Pharmacy (B.Pharm)";
  }
  if (combined.includes("law")) {
    return "Law (LL.B)";
  }
  return "";
}

function cleanPhoneInput(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.length > 10 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length > 10 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export default function UniversalPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [targetUrl, setTargetUrl] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    course: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    course: "",
    form: "",
  });
  const [loading, setLoading] = useState(false);
  const nameInputRef = useRef(null);

  const handleClose = useCallback(() => {
    setShowPopup(false);
  }, []);

  useEffect(() => {
    const hasSubmitted = localStorage.getItem("hasSubmitted");
    if (hasSubmitted === "true") return;

    const handleLinkClick = (e) => {
      const link = e.target.closest("a");
      if (!link) return;

      const href = link.getAttribute("href");
      if (
        href &&
        (href.includes("/colleges/") ||
          href.includes("/engineering") ||
          href.includes("/medical"))
      ) {
        e.preventDefault();
        e.stopPropagation();

        const cleanLabel = extractTargetLabel(link, href);
        const suggestedCourse = inferCourseFromContext(href, cleanLabel);
        const savedName = localStorage.getItem("userName") || "";
        const savedPhone = cleanPhoneInput(localStorage.getItem("userPhone") || "");

        setTargetUrl(href);
        setCollegeName(cleanLabel);
        setFormData((prev) => ({
          name: prev.name || savedName,
          phone: prev.phone || savedPhone,
          course: prev.course || suggestedCourse,
        }));
        setErrors({ name: "", phone: "", course: "", form: "" });
        setShowPopup(true);
      }
    };

    document.addEventListener("click", handleLinkClick, true);
    return () => document.removeEventListener("click", handleLinkClick, true);
  }, []);

  useEffect(() => {
    if (!showPopup) return;
    const timer = setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 30);
    return () => clearTimeout(timer);
  }, [showPopup]);

  const validateName = (name) => {
    const trimmed = String(name || "").trim();
    if (!trimmed) return "Please enter your full name";
    if (trimmed.length < 3) return "Name should be at least 3 characters";
    if (trimmed.length > 60) return "Name is too long (max 60 characters)";
    if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
      return "Use letters, spaces, dots, apostrophes, or hyphens only";
    }
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone) return "Please enter your 10-digit mobile number";
    if (!/^\d{10}$/.test(phone)) return "Enter a valid 10-digit mobile number";
    return "";
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, name: value }));
    if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
  };

  const handlePhoneChange = (e) => {
    const cleaned = cleanPhoneInput(e.target.value);
    setFormData((prev) => ({ ...prev, phone: cleaned }));
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
  };

  const handleCourseSelect = (courseValue) => {
    setFormData((prev) => ({ ...prev, course: courseValue }));
    if (errors.course) setErrors((prev) => ({ ...prev, course: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameError = validateName(formData.name);
    const phoneError = validatePhone(formData.phone);
    const courseError = formData.course ? "" : "Please tap a course above";

    if (nameError || phoneError || courseError) {
      setErrors({
        name: nameError,
        phone: phoneError,
        course: courseError,
        form: "",
      });
      return;
    }

    setLoading(true);
    setErrors((prev) => ({ ...prev, form: "" }));

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone,
          stream: formData.course,
          message: `Interested in: ${collegeName}`,
        }),
      });

      if (response.ok) {
        localStorage.setItem("hasSubmitted", "true");
        localStorage.setItem("userName", formData.name.trim());
        localStorage.setItem("userPhone", formData.phone);

        setShowPopup(false);
        window.location.href = targetUrl;
      } else {
        const data = await response.json().catch(() => null);
        setErrors((prev) => ({
          ...prev,
          form: data?.error || "Could not submit right now. Please try again.",
        }));
      }
    } catch {
      setErrors((prev) => ({
        ...prev,
        form: "Network error. Please check your connection and try again.",
      }));
    } finally {
      setLoading(false);
    }
  };

  const isNameValid = !validateName(formData.name);
  const isPhoneValid = /^\d{10}$/.test(formData.phone);

  return (
    <Modal
      isOpen={showPopup}
      onClose={handleClose}
      title="Get Free Admission Guidance"
      subtitle={`Takes 10 seconds — unlock fees, cutoffs & complete details for ${collegeName}.`}
      maxWidth="max-w-[500px]"
    >
      <div className="mb-5 flex flex-wrap gap-2 rounded-[6px] border border-[#cbd5e1] bg-[#f8fafc] px-3 py-2 text-[12px] font-medium text-[#0f172a]">
        <span className="inline-flex items-center gap-1">
          <CheckCircleIcon size={13} className="text-[#166534]" />
          Free Counselling
        </span>
        <span className="text-[#64748b]">·</span>
        <span className="inline-flex items-center gap-1">
          <CheckCircleIcon size={13} className="text-[#166534]" />
          Instant Access
        </span>
        <span className="text-[#64748b]">·</span>
        <span>No Spam</span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {errors.form && (
          <div
            role="alert"
            className="rounded-[6px] border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-[13px] font-medium text-[#b91c1c]"
          >
            {errors.form}
          </div>
        )}

        <div>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="up-name" required>
              Full Name
            </FieldLabel>
            {isNameValid && (
              <span className="mb-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#166534]">
                <CheckCircleIcon size={12} /> Ready
              </span>
            )}
          </div>
          <Input
            ref={nameInputRef}
            id="up-name"
            type="text"
            name="name"
            autoComplete="name"
            enterKeyHint="next"
            placeholder="e.g. Rahul Kumar"
            value={formData.name}
            hasError={Boolean(errors.name)}
            onChange={handleNameChange}
          />
          <FieldError>{errors.name}</FieldError>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="up-phone" required>
              10-Digit Mobile Number
            </FieldLabel>
            <span
              className={`mb-1.5 font-mono-num text-[11px] font-semibold ${
                isPhoneValid ? "text-[#166534]" : "text-[#475569]"
              }`}
            >
              {formData.phone.length}/10 digits
            </span>
          </div>
          <Input
            id="up-phone"
            type="tel"
            name="phone"
            inputMode="numeric"
            autoComplete="tel-national"
            enterKeyHint="done"
            placeholder="e.g. 9876543210"
            value={formData.phone}
            hasError={Boolean(errors.phone)}
            onChange={handlePhoneChange}
          />
          <FieldError>{errors.phone}</FieldError>
        </div>

        <div>
          <FieldLabel required>Interested Course (Tap to select)</FieldLabel>
          <div className="grid grid-cols-2 gap-2">
            {COURSE_OPTIONS.map((option) => {
              const selected = formData.course === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleCourseSelect(option.value)}
                  className={`min-h-[44px] rounded-[6px] border px-2.5 py-2 text-left text-[12.5px] font-medium transition-colors cursor-pointer ${
                    selected
                      ? "border-[#1d4ed8] bg-[#1d4ed8] text-white"
                      : "border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#0f172a] hover:bg-[#f8fafc]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <FieldError>{errors.course}</FieldError>
        </div>

        <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
          <LockIcon size={14} />
          {loading ? "Unlocking Details..." : "Unlock Instant Access"}
          {!loading && <ArrowRightIcon size={15} />}
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#475569]">
          <ShieldIcon size={14} className="text-[#166534]" />
          We respect your privacy. Only verified admission support.
        </p>
      </form>
    </Modal>
  );
}
