"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import {
  Container,
  Button,
  Input,
  Select,
  Textarea,
  FieldLabel,
} from "../components/ui";
import { CheckCircleIcon, ArrowRightIcon } from "../components/ui/Icons";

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
      <div className="bg-[#f8fafc] py-20">
        <Container size="narrow" className="text-center">
          <div className="rounded-[6px] border border-[#bbf7d0] bg-[#f0fdf4] p-10">
            <CheckCircleIcon size={36} className="mx-auto text-[#166534]" />
            <h1 className="mt-4 font-display text-[26px] font-extrabold text-[#0f172a]">
              Question submitted.
            </h1>
            <p className="mt-2 text-[14.5px] text-[#166534]">
              Our counsellor will respond {SITE.callbackPromise}.
            </p>
            <Button href="/" variant="primary" className="mt-6">
              Back to Home
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16">
      <Container size="narrow">
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#1d4ed8]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-[#0f172a]">Ask a Question</li>
          </ol>
        </nav>

        <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-extrabold text-[#0f172a]">
          Ask an admission question.
        </h1>
        <p className="mt-2 text-[15px] text-[#475569]">
          Send questions on eligibility, cutoffs, BSCC codes, or fees.
        </p>

        <div className="mt-8 overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
          <div className="bg-[#0f172a] px-6 py-4 text-white">
            <h2 className="font-display text-[17px] font-bold text-white">
              Question form
            </h2>
          </div>
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div>
              <FieldLabel htmlFor="aq-name" required>
                Your full name
              </FieldLabel>
              <Input id="aq-name" type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="aq-email" required>
                  Email address
                </FieldLabel>
                <Input id="aq-email" type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="name@example.com" />
              </div>
              <div>
                <FieldLabel htmlFor="aq-phone" required>
                  Mobile number
                </FieldLabel>
                <Input id="aq-phone" type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="10-digit number" className="font-mono-num" />
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="aq-course" required>
                Interested course
              </FieldLabel>
              <Select id="aq-course" name="course" required value={formData.course} onChange={handleChange}>
                <option value="">Select course</option>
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
              <FieldLabel htmlFor="aq-question" required>
                Your question
              </FieldLabel>
              <Textarea id="aq-question" name="question" required rows={5} value={formData.question} onChange={handleChange} placeholder="Type your question here..." />
            </div>
            <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
              {loading ? "Submitting..." : "Submit question"}
              {!loading && <ArrowRightIcon size={15} />}
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}
