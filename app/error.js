"use client";

import { useEffect } from "react";
import { SITE } from "@/lib/site";
import { Container, Card, Button, Badge } from "./components/ui";
import { ArrowRightIcon } from "./components/ui/Icons";

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="bg-[#faf7f2] py-20">
      <Container size="narrow">
        <Card className="border-t-4 border-t-[#d97706] text-center" padding="p-8 sm:p-12">
          <Badge tone="marigold">{SITE.name} · Temporary Issue</Badge>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#162120]">
            Something went wrong loading this page.
          </h1>
          <p className="mx-auto mt-3 max-w-[480px] text-[15px] text-[#4b5856]">
            Please try again, or head back to the college directory while we restore the view.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="md" onClick={() => reset?.()}>
              Try Again
            </Button>
            <Button href="/colleges" variant="secondary" size="md">
              Browse Colleges <ArrowRightIcon size={14} />
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
}
