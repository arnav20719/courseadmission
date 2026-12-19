"use client";

import { useEffect } from "react";
import { SITE } from "@/lib/site";
import { Container, Button } from "./components/ui";
import { ArrowRightIcon } from "./components/ui/Icons";

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="bg-[#f8fafc] py-20">
      <Container size="narrow">
        <div className="overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
          <div className="bg-[#0f172a] px-6 py-4 text-white">
            <span className="font-mono-num text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#93c5fd]">
              {SITE.name} · Error
            </span>
          </div>
          <div className="p-8 sm:p-10 space-y-4">
            <h1 className="font-display text-[clamp(1.65rem,3vw,2.2rem)] font-extrabold text-[#0f172a]">
              This page failed to load.
            </h1>
            <p className="max-w-[480px] text-[15px] text-[#475569]">
              Retry loading the view, or return to the college directory.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" size="md" onClick={() => reset?.()}>
                Try again
              </Button>
              <Button href="/colleges" variant="secondary" size="md">
                Browse colleges <ArrowRightIcon size={14} />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
