"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Container,
  Card,
  Button,
  Input,
  Select,
  Textarea,
  FieldLabel,
} from "../components/ui";
import { ChevronLeftIcon, CheckCircleIcon, ArrowRightIcon } from "../components/ui/Icons";

export default function AskQuestionPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    question: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/ask-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", course: "", question: "" });
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <Container size="narrow" className="py-20 text-center">
        <div className="border border-[#bbf7d0] bg-[#dcfce7] p-10">
          <CheckCircleIcon size={40} className="mx-auto text-[#006624]" />
          <h1 className="mt-4 font-[var(--font-display)] text-[26px] font-semibold text-[#011845]">
            Question Submitted Successfully!
          </h1>
          <p className="mt-2 text-[14px] text-[#14532d]">
            Our counselor will answer your question within 24 hours.
          </p>
          <Button href="/" variant="primary" className="mt-6">
            Back to Home
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <div className="bg-white py-12 sm:py-16">
      <Container size="narrow">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#004ce5] hover:text-[#003bb3]">
          <ChevronLeftIcon size={15} /> Back to Home
        </Link>
        <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,2.75rem)] font-medium text-[#011845]">
          Ask a Question
        </h1>
        <p className="mt-2 text-[15px] text-[#52525c]">
          Get expert answers to your admission, cutoff, scholarship, and college-related questions.
        </p>

        <Card className="mt-8 border-t-4 border-t-[#004ce5]" padding="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <FieldLabel htmlFor="aq-name" required>Your Full Name</FieldLabel>
              <Input id="aq-name" type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="aq-email" required>Email Address</FieldLabel>
                <Input id="aq-email" type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Enter your email" />
              </div>
              <div>
                <FieldLabel htmlFor="aq-phone" required>Mobile Number</FieldLabel>
                <Input id="aq-phone" type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="Enter your mobile number" />
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="aq-course" required>Interested Course</FieldLabel>
              <Select id="aq-course" name="course" required value={formData.course} onChange={handleChange}>
                <option value="">Select Course</option>
                <option value="Engineering (B.Tech)">Engineering (B.Tech)</option>
                <option value="Medical (MBBS)">Medical (MBBS)</option>
                <option value="Management (BBA/MBA)">Management (BBA/MBA)</option>
                <option value="Computer Applications (BCA/MCA)">Computer Applications (BCA/MCA)</option>
                <option value="Commerce (B.Com/M.Com)">Commerce (B.Com/M.Com)</option>
                <option value="Arts (BA/MA)">Arts (BA/MA)</option>
                <option value="Law (LL.B)">Law (LL.B)</option>
                <option value="Pharmacy (B.Pharm)">Pharmacy (B.Pharm)</option>
                <option value="Agriculture (B.Sc)">Agriculture (B.Sc)</option>
              </Select>
            </div>
            <div>
              <FieldLabel htmlFor="aq-question" required>Your Question</FieldLabel>
              <Textarea id="aq-question" name="question" required rows={5} value={formData.question} onChange={handleChange} placeholder="Type your question here..." />
            </div>
            <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
              {loading ? "Submitting..." : "Submit Question"}
              {!loading && <ArrowRightIcon size={15} />}
            </Button>
          </form>
        </Card>
      </Container>
    </div>
  );
}
