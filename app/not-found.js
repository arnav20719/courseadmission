import { SITE } from "@/lib/site";
import { Container, Card, Button, Badge } from "./components/ui";
import { ArrowRightIcon } from "./components/ui/Icons";

export default function NotFoundPage() {
  return (
    <div className="bg-[#faf7f2] py-20">
      <Container size="narrow">
        <Card className="border-t-4 border-t-[#0f5c56] text-center" padding="p-8 sm:p-12">
          <Badge tone="teal">{SITE.name} · 404</Badge>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(1.85rem,3.2vw,2.6rem)] font-semibold text-[#162120]">
            We could not find that page.
          </h1>
          <p className="mx-auto mt-3 max-w-[480px] text-[15px] text-[#4b5856]">
            The link may have moved, or the college URL may be mistyped. Try searching the full directory or speaking with a counsellor.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/colleges" variant="primary" size="md">
              Browse All Colleges <ArrowRightIcon size={14} />
            </Button>
            <Button href="/" variant="secondary" size="md">
              Back to Home
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
}
