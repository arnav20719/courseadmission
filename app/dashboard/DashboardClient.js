"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Container, Button } from "../components/ui";
import { MessageIcon, CloseIcon, ArrowRightIcon } from "../components/ui/Icons";

export default function DashboardClient({
  totalColleges = 0,
  totalBscc = 0,
  totalStates = 0,
  streamCount = 8,
}) {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    const hasSubmitted = sessionStorage.getItem("hasSubmittedLead");
    const name = sessionStorage.getItem("userName");

    if (!hasSubmitted) {
      router.push("/");
    }

    if (name) {
      requestAnimationFrame(() => setUserName(name));
    }
  }, [router]);

  const stats = [
    {
      value: totalColleges.toLocaleString("en-IN"),
      label: "Indexed colleges",
      desc: "Merged AISHE & BSCC directory",
    },
    {
      value: totalBscc.toLocaleString("en-IN"),
      label: "BSCC eligible",
      desc: "State & district filterable",
    },
    {
      value: String(totalStates),
      label: "States & UTs",
      desc: "Nationwide coverage",
    },
    {
      value: String(streamCount),
      label: "Core streams",
      desc: "Engineering, Medical, MBA & more",
    },
  ];

  return (
    <div className="bg-white">
      <div className="bg-[#0f172a] text-white border-b border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="font-display text-[17px] font-bold">Student Dashboard</p>
            <p className="font-mono-num text-[11.5px] text-[#93c5fd]">
              Welcome{userName ? `, ${userName}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[13.5px] font-medium">
            <Link href="/dashboard" className="text-white hover:text-[#93c5fd]">
              Overview
            </Link>
            <Link href="/colleges" className="text-[#cbd5e1] hover:text-white">
              Colleges
            </Link>
            <Link href="/compare" className="text-[#cbd5e1] hover:text-white">
              Compare
            </Link>
            <Link href="/bihar-credit-card" className="text-[#cbd5e1] hover:text-white">
              BSCC
            </Link>
            <Button variant="primary" size="sm" onClick={() => setShowChatbot(!showChatbot)}>
              <MessageIcon size={14} /> Assistant
            </Button>
          </div>
        </Container>
      </div>

      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-12">
        <Container>
          <span className="eyebrow">Workspace</span>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold text-[#0f172a]">
            Shortlist your next college.
          </h1>
          <p className="mt-2 max-w-[600px] text-[15px] text-[#475569]">
            Browse indexed institutions, compare up to three options side by side,
            and check Bihar Student Credit Card eligibility.
          </p>
        </Container>
      </section>

      <section className="py-12">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0]">
            {stats.map((item) => (
              <div key={item.label} className="border-r border-b border-[#e2e8f0] bg-white p-6">
                <p className="font-mono-num text-[28px] font-semibold text-[#0f172a]">
                  {item.value}
                </p>
                <p className="mt-2 text-[14px] font-semibold text-[#0f172a]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="/colleges" variant="primary" size="lg">
              Explore all colleges
              <ArrowRightIcon size={15} />
            </Button>
            <Button href="/compare" variant="secondary" size="lg">
              Open comparison table
            </Button>
          </div>
        </Container>
      </section>

      {showChatbot && (
        <div className="animate-slide-up fixed bottom-6 right-6 z-[105] w-[calc(100vw-32px)] max-w-[400px] h-[500px] overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.18)] flex flex-col">
          <div className="flex items-center justify-between bg-[#0f172a] px-4 py-3 text-white">
            <span className="text-[14px] font-semibold">Admission Assistant</span>
            <button
              type="button"
              onClick={() => setShowChatbot(false)}
              aria-label="Close chatbot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-white/25 text-white cursor-pointer hover:bg-white/10"
            >
              <CloseIcon size={15} />
            </button>
          </div>
          <iframe
            src="https://project-s479m.vercel.app"
            className="w-full flex-1 border-0"
            title="Chatbot"
          />
        </div>
      )}
    </div>
  );
}
