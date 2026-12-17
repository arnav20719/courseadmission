"use client";

import { useState } from "react";
import { Modal, Button, Input, Select, FieldLabel, FieldError } from "./ui";
import { ArrowRightIcon } from "./ui/Icons";

export default function SignupPopup({ isOpen, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    course: "",
    city: "",
  });
  const [otp, setOtp] = useState("");
  const [sentOtp, setSentOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [resendTimer, setResendTimer] = useState(0);

  if (!isOpen) return null;

  const validateName = (name) => {
    if (!name) return "Full name is required";
    if (!/^[A-Za-z\s]{3,50}$/.test(name)) return "Use only letters (A-Z)";
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone) return "Mobile number is required";
    if (!/^[6-9]\d{9}$/.test(phone))
      return "Enter 10-digit mobile number starting with 6-9";
    return "";
  };

  const validateEmail = (email) => {
    if (!email) return "Email is required";
    if (!/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(email))
      return "Enter valid email";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    return "";
  };

  const sendOtp = async () => {
    const phoneError = validatePhone(formData.phone);
    if (phoneError) {
      setErrors({ phone: phoneError });
      return false;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formData.phone }),
      });
      const data = await response.json();

      if (response.ok) {
        setSentOtp(data.otp);
        if (data.otp) alert(`Dev OTP: ${data.otp}`);
        else alert("OTP sent to your mobile number.");
        setStep(2);
        setResendTimer(60);
        const timer = setInterval(() => {
          setResendTimer((prev) => {
            if (prev <= 1) clearInterval(timer);
            return prev - 1;
          });
        }, 1000);
      } else {
        alert(data.error || "Failed to send OTP");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      setErrors({ otp: "Please enter 6-digit OTP" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formData.phone, otp: otp }),
      });
      const data = await response.json();

      if (response.ok) {
        setStep(3);
        setErrors({});
      } else {
        setErrors({ otp: data.error || "Invalid OTP" });
      }
    } catch {
      setErrors({ otp: "Verification failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    if (nameError || emailError || passwordError) {
      setErrors({ name: nameError, email: emailError, password: passwordError });
      return;
    }

    if (!formData.course) {
      setErrors({ course: "Please select a course" });
      return;
    }

    if (!formData.city) {
      setErrors({ city: "Please select your city" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
          course: formData.course,
          city: formData.city,
          otp: otp,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("userName", formData.name);
        localStorage.setItem("userPhone", formData.phone);
        localStorage.setItem("userEmail", formData.email);
        localStorage.setItem("isLoggedIn", "true");
        alert(`Welcome ${formData.name}! Account created successfully.`);
        onSuccess(formData.name);
        onClose();
      } else {
        alert(data.error || "Signup failed. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const titles = {
    1: "Create Account",
    2: "Verify OTP",
    3: "Complete Profile",
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={titles[step]}
      subtitle={`Step ${step} of 3 — Free student access to college details and counseling.`}
      maxWidth="max-w-[480px]"
    >
      {/* Step Progress Bar */}
      <div className="mb-6 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`h-1 rounded-full transition-colors ${n <= step ? "bg-[#0f5c56]" : "bg-[#e3ddd1]"}`}
          />
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <FieldLabel htmlFor="su-name" required>
              Full Name
            </FieldLabel>
            <Input
              id="su-name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              hasError={Boolean(errors.name)}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <FieldError>{errors.name}</FieldError>
          </div>

          <div>
            <FieldLabel htmlFor="su-phone" required>
              Mobile Number
            </FieldLabel>
            <div className="flex gap-2">
              <Select aria-label="Country code" className="w-[88px] shrink-0">
                <option>+91</option>
              </Select>
              <Input
                id="su-phone"
                type="tel"
                placeholder="10-digit mobile number"
                value={formData.phone}
                hasError={Boolean(errors.phone)}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value.slice(0, 10) })
                }
              />
            </div>
            <FieldError>{errors.phone}</FieldError>
          </div>

          <Button
            onClick={sendOtp}
            disabled={loading}
            variant="primary"
            size="lg"
            fullWidth
          >
            {loading ? "Sending..." : "Send OTP"}
            {!loading && <ArrowRightIcon size={15} />}
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="rounded-lg border border-[#b7ddd6] bg-[#e4f2ef] px-3.5 py-2.5 text-[13px] text-[#082e2b]">
            OTP sent to <strong>{formData.phone}</strong>
            {sentOtp ? "" : ""}
          </p>

          <div>
            <FieldLabel htmlFor="su-otp" required>
              6-Digit OTP
            </FieldLabel>
            <Input
              id="su-otp"
              type="text"
              placeholder="------"
              value={otp}
              hasError={Boolean(errors.otp)}
              onChange={(e) => setOtp(e.target.value.slice(0, 6))}
              className="text-center font-[var(--font-mono)] text-[20px] tracking-[0.4em]"
            />
            <FieldError>{errors.otp}</FieldError>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button onClick={() => setStep(1)} variant="secondary" fullWidth>
              Back
            </Button>
            <Button onClick={verifyOtp} disabled={loading} variant="primary" fullWidth>
              {loading ? "Verifying..." : "Verify OTP"}
            </Button>
          </div>

          {resendTimer > 0 ? (
            <p className="text-center text-[12px] text-[#616161]">
              Resend OTP in {resendTimer}s
            </p>
          ) : (
            <Button onClick={sendOtp} variant="ghost" size="sm" fullWidth>
              Resend OTP
            </Button>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div>
            <FieldLabel htmlFor="su-email" required>
              Email Address
            </FieldLabel>
            <Input
              id="su-email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              hasError={Boolean(errors.email)}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <FieldError>{errors.email}</FieldError>
          </div>

          <div>
            <FieldLabel htmlFor="su-pass" required>
              Create Password
            </FieldLabel>
            <Input
              id="su-pass"
              type="password"
              placeholder="Create Password (min 8 chars)"
              value={formData.password}
              hasError={Boolean(errors.password)}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <FieldError>{errors.password}</FieldError>
          </div>

          <div>
            <FieldLabel htmlFor="su-course" required>
              Select Course
            </FieldLabel>
            <Select
              id="su-course"
              value={formData.course}
              hasError={Boolean(errors.course)}
              onChange={(e) =>
                setFormData({ ...formData, course: e.target.value })
              }
            >
              <option value="">Select Course *</option>
              <option value="Engineering">Engineering (B.Tech/BE)</option>
              <option value="Medical">Medical (MBBS/BDS)</option>
              <option value="Management">Management (BBA/MBA)</option>
              <option value="Computer">Computer (BCA/MCA)</option>
            </Select>
            <FieldError>{errors.course}</FieldError>
          </div>

          <div>
            <FieldLabel htmlFor="su-city" required>
              Select City
            </FieldLabel>
            <Select
              id="su-city"
              value={formData.city}
              hasError={Boolean(errors.city)}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            >
              <option value="">Select City *</option>
              <option value="Patna">Patna</option>
              <option value="Delhi">Delhi</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Chennai">Chennai</option>
              <option value="Kolkata">Kolkata</option>
            </Select>
            <FieldError>{errors.city}</FieldError>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading}
            variant="primary"
            size="lg"
            fullWidth
          >
            {loading ? "Creating Account..." : "Complete Sign Up"}
            {!loading && <ArrowRightIcon size={15} />}
          </Button>
        </div>
      )}
    </Modal>
  );
}
