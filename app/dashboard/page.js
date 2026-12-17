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
    <div className="bg-[#faf7f2]">
      {/* Sub-navigation Bar */}
      <div className="bg-[#082e2b] text-white border-b border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="font-[var(--font-display)] text-[18px] font-semibold">
              Student Dashboard
            </p>
            <p className="text-[12px] text-[#fcd34d]">
              Welcome{userName ? `, ${userName}` : ""}!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium">
            <Link href="/dashboard" className="text-white hover:text-[#fcd34d]">Home</Link>
            <Link href="/colleges" className="text-white/80 hover:text-white">Colleges</Link>
            <Link href="/bihar-credit-card" className="text-white/80 hover:text-white">Bihar Credit Card</Link>
            <Button variant="accent" size="sm" onClick={() => setShowChatbot(!showChatbot)}>
              <MessageIcon size={14} /> Chatbot
            </Button>
          </div>
        </Container>
      </div>

      <section className="editorial-hero-bg border-b border-[#e3ddd1] py-14 text-center">
        <Container>
          <h1 className="font-[var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] font-semibold text-[#162120]">
            Find your next college.
          </h1>
          <p className="mx-auto mt-3 max-w-[600px] text-[16px] text-[#4b5856]">
            Browse 58,000+ colleges, compare options side by side, and check BSCC eligibility.
          </p>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: BuildingIcon, title: "58,000+ Colleges", desc: "Indexed institutions across India" },
              { Icon: BookOpenIcon, title: "8+ Core Streams", desc: "Engineering, Medical, Management & more" },
              { Icon: BarChartIcon, title: "Fee Comparison", desc: "Compare institutions side by side" },
              { Icon: WalletIcon, title: "Bihar Credit Card", desc: "4,238 eligible colleges listed" },
            ].map((stat) => {
              const Icon = stat.Icon;
              return (
                <Card key={stat.title} interactive className="text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4f2ef] text-[#0f5c56]">
                    <Icon size={22} />
                  </span>
                  <h2 className="mt-4 font-[var(--font-display)] text-[20px] font-semibold text-[#162120]">
                    {stat.title}
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#4b5856]">{stat.desc}</p>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 rounded-xl border border-[#e3ddd1] bg-white p-10 text-center">
            <Button href="/colleges" variant="primary" size="lg">
              Explore All Colleges
              <ArrowRightIcon size={15} />
            </Button>
          </div>
        </Container>
      </section>

      {showChatbot && (
        <div className="animate-slide-up fixed bottom-[64px] right-4 z-[105] w-[calc(100vw-32px)] max-w-[400px] h-[500px] overflow-hidden rounded-2xl border border-[#082e2b] bg-white shadow-[0_16px_40px_rgba(8,46,43,0.22)] flex flex-col">
          <div className="flex items-center justify-between bg-[#082e2b] px-4 py-3 text-white">
            <span className="text-[14px] font-semibold">Admission Assistant</span>
            <button
              type="button"
              onClick={() => setShowChatbot(false)}
              aria-label="Close chatbot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 text-white cursor-pointer hover:bg-white/10"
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
