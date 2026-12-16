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

export default function WriteReviewPage() {
  const [formData, setFormData] = useState({
    name: "",
    college: "",
    course: "",
    rating: "",
    review: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/write-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", college: "", course: "", rating: "", review: "" });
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
            Thank You for Your Review!
          </h1>
          <p className="mt-2 text-[14px] text-[#14532d]">
            Your review will help other students make informed decisions.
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
          Write a College Review
        </h1>
        <p className="mt-2 text-[15px] text-[#52525c]">
          Share your campus experience to help incoming students evaluate academics, placements, and infrastructure.
        </p>

        <Card className="mt-8 border-t-4 border-t-[#004ce5]" padding="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <FieldLabel htmlFor="wr-name" required>Your Name</FieldLabel>
              <Input id="wr-name" type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="wr-college" required>College Name</FieldLabel>
                <Input id="wr-college" type="text" name="college" required value={formData.college} onChange={handleChange} placeholder="Enter college name" />
              </div>
              <div>
                <FieldLabel htmlFor="wr-course" required>Course Studied</FieldLabel>
                <Input id="wr-course" type="text" name="course" required value={formData.course} onChange={handleChange} placeholder="Enter your course name" />
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="wr-rating" required>Rating (out of 5)</FieldLabel>
              <Select id="wr-rating" name="rating" required value={formData.rating} onChange={handleChange}>
                <option value="">Select Rating</option>
                <option value="5">5 / 5 — Excellent</option>
                <option value="4">4 / 5 — Very Good</option>
                <option value="3">3 / 5 — Good</option>
                <option value="2">2 / 5 — Average</option>
                <option value="1">1 / 5 — Poor</option>
              </Select>
            </div>
            <div>
              <FieldLabel htmlFor="wr-review" required>Your Review</FieldLabel>
              <Textarea id="wr-review" name="review" required rows={6} value={formData.review} onChange={handleChange} placeholder="Share your experience about academics, placement, faculty, infrastructure..." />
            </div>
            <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
              {loading ? "Submitting..." : "Submit Review"}
              {!loading && <ArrowRightIcon size={15} />}
            </Button>
          </form>
        </Card>
      </Container>
    </div>
  );
}
