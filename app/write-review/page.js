"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Container,
  Button,
  Input,
  Select,
  Textarea,
  FieldLabel,
} from "../components/ui";
import { CheckCircleIcon, ArrowRightIcon } from "../components/ui/Icons";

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
      <div className="bg-[#f8fafc] py-20">
        <Container size="narrow" className="text-center">
          <div className="rounded-[6px] border border-[#bbf7d0] bg-[#f0fdf4] p-10">
            <CheckCircleIcon size={36} className="mx-auto text-[#166534]" />
            <h1 className="mt-4 font-display text-[26px] font-extrabold text-[#0f172a]">
              Thank you for your review.
            </h1>
            <p className="mt-2 text-[14.5px] text-[#166534]">
              Your submission helps incoming students evaluate colleges.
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
            <li className="font-semibold text-[#0f172a]">Write a Review</li>
          </ol>
        </nav>

        <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-extrabold text-[#0f172a]">
          Write a college review.
        </h1>
        <p className="mt-2 text-[15px] text-[#475569]">
          Share factual notes on faculty, fees, hostels, and placements.
        </p>

        <div className="mt-8 overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
          <div className="bg-[#0f172a] px-6 py-4 text-white">
            <h2 className="font-display text-[17px] font-bold text-white">
              Review details
            </h2>
          </div>
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div>
              <FieldLabel htmlFor="wr-name" required>
                Your name
              </FieldLabel>
              <Input id="wr-name" type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="wr-college" required>
                  College name
                </FieldLabel>
                <Input id="wr-college" type="text" name="college" required value={formData.college} onChange={handleChange} placeholder="Enter college name" />
              </div>
              <div>
                <FieldLabel htmlFor="wr-course" required>
                  Course studied
                </FieldLabel>
                <Input id="wr-course" type="text" name="course" required value={formData.course} onChange={handleChange} placeholder="e.g. B.Tech CSE" />
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="wr-rating" required>
                Rating (out of 5)
              </FieldLabel>
              <Select id="wr-rating" name="rating" required value={formData.rating} onChange={handleChange}>
                <option value="">Select rating</option>
                <option value="5">5 / 5 — Excellent</option>
                <option value="4">4 / 5 — Very Good</option>
                <option value="3">3 / 5 — Good</option>
                <option value="2">2 / 5 — Average</option>
                <option value="1">1 / 5 — Poor</option>
              </Select>
            </div>
            <div>
              <FieldLabel htmlFor="wr-review" required>
                Your review
              </FieldLabel>
              <Textarea id="wr-review" name="review" required rows={6} value={formData.review} onChange={handleChange} placeholder="Academics, placements, faculty, hostel, fees..." />
            </div>
            <Button type="submit" disabled={loading} variant="primary" size="lg" fullWidth>
              {loading ? "Submitting..." : "Submit review"}
              {!loading && <ArrowRightIcon size={15} />}
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}
