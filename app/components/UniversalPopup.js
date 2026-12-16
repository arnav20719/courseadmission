"use client";

import { useState, useEffect } from "react";
import { Modal, Button, Input, Select, FieldLabel, FieldError } from "./ui";
import { LockIcon, ArrowRightIcon, ShieldIcon } from "./ui/Icons";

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
  });
  const [loading, setLoading] = useState(false);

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

        setTargetUrl(href);
        const nameElement = link.querySelector("h3") || link.querySelector("h2") || link;
        const name = nameElement?.innerText || "College";
        setCollegeName(name);
        setShowPopup(true);
      }
    };

    document.addEventListener("click", handleLinkClick, true);
    return () => document.removeEventListener("click", handleLinkClick, true);
  }, []);

  const validateName = (name) => {
    if (!name.trim()) return "Name is required";
    if (name.trim().length < 3) return "Name must be at least 3 characters";
    if (name.length > 50) return "Name is too long";
    if (!/^[a-zA-Z\s\.\-]+$/.test(name))
      return "Name should only contain letters, spaces, dots, or hyphens";
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone.trim()) return "Mobile number is required";
    if (!/^\d{10}$/.test(phone)) return "Mobile number must be exactly 10 digits";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "name") setErrors({ ...errors, name: "" });
    if (name === "phone") setErrors({ ...errors, phone: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameError = validateName(formData.name);
    const phoneError = validatePhone(formData.phone);

    if (nameError || phoneError) {
      setErrors({ name: nameError, phone: phoneError });
      return;
    }

    if (!formData.course) {
      alert("Please select a course");
      return;
    }

    setLoading(true);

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
        localStorage.setItem("userName", formData.name);
        localStorage.setItem("userPhone", formData.phone);

        setShowPopup(false);
        window.location.href = targetUrl;
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={showPopup}
      onClose={() => setShowPopup(false)}
      title="Get Admission Guidance"
      subtitle={`Enter your details to unlock ${collegeName}.`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <FieldLabel htmlFor="up-name" required>
            Full Name
          </FieldLabel>
          <Input
            id="up-name"
            type="text"
            name="name"
            placeholder="Full Name (min. 3 characters)"
            value={formData.name}
            hasError={Boolean(errors.name)}
            onChange={handleChange}
          />
          <FieldError>{errors.name}</FieldError>
        </div>

        <div>
          <FieldLabel htmlFor="up-phone" required>
            10-Digit Mobile Number
          </FieldLabel>
          <Input
            id="up-phone"
            type="tel"
            name="phone"
            placeholder="10-digit Mobile Number"
            value={formData.phone}
            maxLength={10}
            hasError={Boolean(errors.phone)}
            onChange={handleChange}
          />
          <FieldError>{errors.phone}</FieldError>
        </div>

        <div>
          <FieldLabel htmlFor="up-course" required>
            Interested Course
          </FieldLabel>
          <Select
            id="up-course"
            name="course"
            required
            value={formData.course}
            onChange={handleChange}
          >
            <option value="">Select Interested Course *</option>
            <option value="Engineering (B.Tech)">Engineering (B.Tech)</option>
            <option value="Medical (MBBS)">Medical (MBBS)</option>
            <option value="Management (MBA/BBA)">Management (MBA/BBA)</option>
            <option value="Computer Applications (BCA/MCA)">
              Computer Applications (BCA/MCA)
            </option>
            <option value="Commerce (B.Com/M.Com)">Commerce (B.Com/M.Com)</option>
            <option value="Arts (BA/MA)">Arts (BA/MA)</option>
            <option value="Law (LL.B)">Law (LL.B)</option>
            <option value="Pharmacy (B.Pharm)">Pharmacy (B.Pharm)</option>
          </Select>
        </div>

        <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
          <LockIcon size={14} />
          {loading ? "Submitting..." : "Unlock Details"}
          {!loading && <ArrowRightIcon size={15} />}
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#616161]">
          <ShieldIcon size={14} className="text-[#006624]" />
          We respect your privacy. No spam calls.
        </p>
      </form>
    </Modal>
  );
}
