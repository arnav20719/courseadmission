"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Container, Card, Button } from "../components/ui";
import {
  BuildingIcon,
  BookOpenIcon,
  BarChartIcon,
  WalletIcon,
  MessageIcon,
  CloseIcon,
  ArrowRightIcon,
} from "../components/ui/Icons";

export default function Dashboard() {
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

  return (
    <div className="bg-white">
      {/* Sub-navigation Bar */}
      <div className="bg-[#011845] text-white border-b border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="font-[var(--font-display)] text-[18px] font-semibold">
              Student Dashboard
            </p>
            <p className="text-[12px] text-[#7cc4ff]">
              Welcome{userName ? `, ${userName}` : ""}!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium">
            <Link href="/dashboard" className="text-white hover:text-[#7cc4ff]">Home</Link>
            <Link href="/colleges" className="text-white/80 hover:text-white">Colleges</Link>
            <Link href="/bihar-credit-card" className="text-white/80 hover:text-white">Bihar Credit Card</Link>
            <Button variant="primary" size="sm" onClick={() => setShowChatbot(!showChatbot)}>
              <MessageIcon size={14} /> Chatbot
            </Button>
          </div>
        </Container>
      </div>

      <section className="hero-perspective-bg border-b border-[#e4e4e4] py-14 text-center">
        <Container>
          <h1 className="font-[var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#011845]">
            Find Your Perfect College
          </h1>
          <p className="mx-auto mt-3 max-w-[600px] text-[16px] text-[#52525c]">
            Browse top colleges, 50+ courses, compare fees, and get expert admission guidance.
          </p>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: BuildingIcon, title: "9+ Colleges", desc: "Top institutions across India" },
              { Icon: BookOpenIcon, title: "50+ Courses", desc: "Engineering, Medical, Management & more" },
              { Icon: BarChartIcon, title: "Fee Comparison", desc: "Compare fees across colleges" },
              { Icon: WalletIcon, title: "Bihar Credit Card", desc: "Up to ₹4 Lakhs education loan" },
            ].map((stat) => {
              const Icon = stat.Icon;
              return (
                <Card key={stat.title} interactive className="text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center bg-[#e9f1ff] text-[#004ce5]">
                    <Icon size={22} />
                  </span>
                  <h2 className="mt-4 font-[var(--font-display)] text-[20px] font-semibold text-[#011845]">
                    {stat.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-[#52525c]">{stat.desc}</p>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 border border-[#e4e4e4] bg-[#fafaf9] p-10 text-center">
            <Button href="/colleges" variant="primary" size="lg">
              Explore All Colleges
              <ArrowRightIcon size={15} />
            </Button>
          </div>
        </Container>
      </section>

      {showChatbot && (
        <div className="animate-slide-up fixed bottom-[64px] right-4 z-[105] w-[calc(100vw-32px)] max-w-[400px] h-[500px] border border-[#011845] bg-white shadow-[0_12px_36px_rgba(1,24,69,0.22)] flex flex-col">
          <div className="flex items-center justify-between bg-[#011845] px-4 py-3 text-white">
            <span className="text-[14px] font-semibold">Admission Assistant</span>
            <button
              type="button"
              onClick={() => setShowChatbot(false)}
              aria-label="Close chatbot"
              className="inline-flex h-8 w-8 items-center justify-center border border-white/25 text-white cursor-pointer hover:bg-white/10"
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
