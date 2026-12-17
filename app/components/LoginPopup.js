"use client";

import { useState } from "react";
import { Modal, Button, Input, FieldLabel, FieldError } from "./ui";
import { ArrowRightIcon } from "./ui/Icons";

export default function LoginPopup({ isOpen, onClose, onSuccess }) {
  const [step, setStep] = useState("login");
  const [loginData, setLoginData] = useState({ email: "", phone: "", password: "" });
  const [otpData, setOtpData] = useState({ phone: "", otp: "", newPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resetStep, setResetStep] = useState(1);
  const [sentOtp, setSentOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  if (!isOpen) return null;

  const handleLogin = async () => {
    setError("");
    if (!loginData.password) {
      setError("Password is required");
      return;
    }
    if (!loginData.email && !loginData.phone) {
      setError("Please enter email or phone number");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("userName", data.name);
        localStorage.setItem("userPhone", data.phone);
        localStorage.setItem("userEmail", data.email);
        localStorage.setItem("isLoggedIn", "true");
        onSuccess(data.name);
        onClose();
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const sendResetOtp = async () => {
    if (!otpData.phone || otpData.phone.length !== 10) {
      setError("Enter valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: otpData.phone }),
      });
      const data = await response.json();

      if (response.ok) {
        setSentOtp(data.otp);
        alert(`Your OTP is: ${data.otp} (Demo - In production, this will be sent via SMS)`);
        setResetStep(2);
        setResendTimer(60);
        const timer = setInterval(() => {
          setResendTimer((prev) => {
            if (prev <= 1) clearInterval(timer);
            return prev - 1;
          });
        }, 1000);
      } else {
        setError(data.error || "Failed to send OTP");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const verifyResetOtp = async () => {
    if (!otpData.otp || otpData.otp.length !== 6) {
      setError("Enter 6-digit OTP");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: otpData.phone, otp: otpData.otp }),
      });

      if (response.ok) {
        setResetStep(3);
        setError("");
      } else {
        const data = await response.json();
        setError(data.error || "Invalid OTP");
      }
    } catch {
      setError("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (!otpData.newPassword || otpData.newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: otpData.phone,
          otp: otpData.otp,
          newPassword: otpData.newPassword,
        }),
      });
      const data = await response.json();

      if (response.ok) {
        alert("Password reset successfully! Please login with your new password.");
        setStep("login");
        setResetStep(1);
        setOtpData({ phone: "", otp: "", newPassword: "" });
      } else {
        setError(data.error || "Failed to reset password");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === "login" ? "Welcome Back" : "Reset Password"}
      subtitle={
        step === "login"
          ? "Sign in with your email or mobile number."
          : `Step ${resetStep} of 3 — Recover access via OTP verification.`
      }
    >
      {step === "login" && (
        <div className="space-y-4">
          <div>
            <FieldLabel htmlFor="login-email">Email Address</FieldLabel>
            <Input
              id="login-email"
              type="email"
              placeholder="name@example.com"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#62706e]">
            <span className="h-px flex-1 bg-[#e3ddd1]" />
            OR
            <span className="h-px flex-1 bg-[#e3ddd1]" />
          </div>

          <div>
            <FieldLabel htmlFor="login-phone">Mobile Number</FieldLabel>
            <Input
              id="login-phone"
              type="tel"
              placeholder="10-digit mobile number"
              value={loginData.phone}
              onChange={(e) =>
                setLoginData({ ...loginData, phone: e.target.value.slice(0, 10) })
              }
            />
          </div>

          <div>
            <FieldLabel htmlFor="login-password" required>
              Password
            </FieldLabel>
            <Input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
            />
          </div>

          <FieldError className="text-center">{error}</FieldError>

          <Button
            onClick={handleLogin}
            disabled={loading}
            variant="primary"
            size="lg"
            fullWidth
          >
            {loading ? "Logging in..." : "Login"}
            {!loading && <ArrowRightIcon size={15} />}
          </Button>

          <div className="flex items-center justify-between border-t border-[#e3ddd1] pt-4 text-[13px]">
            <button
              type="button"
              onClick={() => {
                setStep("forgot");
                setError("");
              }}
              className="font-semibold text-[#0f5c56] hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
            <span className="text-[#4b5856]">
              New here?{" "}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setTimeout(() => document.querySelector(".signup-btn")?.click(), 100);
                }}
                className="font-semibold text-[#162120] hover:text-[#0f5c56] cursor-pointer"
              >
                Sign Up
              </button>
            </span>
          </div>
        </div>
      )}

      {step === "forgot" && (
        <div className="space-y-4">
          {/* Progress indicator */}
          <div className="grid grid-cols-3 gap-1.5 mb-2" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`h-1 rounded-full ${n <= resetStep ? "bg-[#0f5c56]" : "bg-[#e3ddd1]"}`}
              />
            ))}
          </div>

          {resetStep === 1 && (
            <>
              <div>
                <FieldLabel htmlFor="fp-phone" required>
                  Registered Mobile Number
                </FieldLabel>
                <Input
                  id="fp-phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={otpData.phone}
                  onChange={(e) =>
                    setOtpData({ ...otpData, phone: e.target.value.slice(0, 10) })
                  }
                />
              </div>
              <Button
                onClick={sendResetOtp}
                disabled={loading}
                variant="primary"
                size="lg"
                fullWidth
              >
                {loading ? "Sending..." : "Send OTP"}
                {!loading && <ArrowRightIcon size={15} />}
              </Button>
            </>
          )}

          {resetStep === 2 && (
            <>
              <p className="rounded-lg text-[13px] text-[#082e2b] bg-[#e4f2ef] border border-[#b7ddd6] px-3 py-2.5">
                OTP sent to <strong>{otpData.phone}</strong>
                {sentOtp ? "" : ""}
              </p>
              <div>
                <FieldLabel htmlFor="fp-otp" required>
                  6-Digit OTP
                </FieldLabel>
                <Input
                  id="fp-otp"
                  type="text"
                  placeholder="------"
                  value={otpData.otp}
                  onChange={(e) =>
                    setOtpData({ ...otpData, otp: e.target.value.slice(0, 6) })
                  }
                  className="text-center font-[var(--font-mono)] text-[20px] tracking-[0.4em]"
                />
              </div>
              <Button
                onClick={verifyResetOtp}
                disabled={loading}
                variant="primary"
                size="lg"
                fullWidth
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </Button>
              {resendTimer > 0 ? (
                <p className="text-center text-[12px] text-[#616161]">
                  Resend OTP in {resendTimer}s
                </p>
              ) : (
                <Button onClick={sendResetOtp} variant="ghost" size="sm" fullWidth>
                  Resend OTP
                </Button>
              )}
            </>
          )}

          {resetStep === 3 && (
            <>
              <div>
                <FieldLabel htmlFor="fp-newpass" required>
                  New Password
                </FieldLabel>
                <Input
                  id="fp-newpass"
                  type="password"
                  placeholder="Minimum 6 characters"
                  value={otpData.newPassword}
                  onChange={(e) =>
                    setOtpData({ ...otpData, newPassword: e.target.value })
                  }
                />
              </div>
              <Button
                onClick={resetPassword}
                disabled={loading}
                variant="primary"
                size="lg"
                fullWidth
              >
                {loading ? "Resetting..." : "Reset Password"}
                {!loading && <ArrowRightIcon size={15} />}
              </Button>
            </>
          )}

          <FieldError className="text-center">{error}</FieldError>

          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => {
              setStep("login");
              setResetStep(1);
              setError("");
            }}
          >
            Back to Login
          </Button>
        </div>
      )}
    </Modal>
  );
}
