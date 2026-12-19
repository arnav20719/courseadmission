import { SITE } from "@/lib/site";
import { Container, Button } from "./components/ui";
import { ArrowRightIcon } from "./components/ui/Icons";

export default function NotFoundPage() {
  return (
    <div className="bg-[#f8fafc] py-20">
      <Container size="narrow">
        <div className="overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-white">
          <div className="bg-[#0f172a] px-6 py-4 text-white">
            <span className="font-mono-num text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#93c5fd]">
              {SITE.name} · 404
            </span>
          </div>
          <div className="p-8 sm:p-10 space-y-4">
            <h1 className="font-display text-[clamp(1.65rem,3vw,2.2rem)] font-extrabold text-[#0f172a]">
              Page not found.
            </h1>
            <p className="max-w-[480px] text-[15px] text-[#475569]">
              The link may have moved or the college URL may be mistyped. Search
              the directory or head back home.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/colleges" variant="primary" size="md">
                Browse colleges <ArrowRightIcon size={14} />
              </Button>
              <Button href="/" variant="secondary" size="md">
                Back to home
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
