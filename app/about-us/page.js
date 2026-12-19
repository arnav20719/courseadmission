import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card, Button } from "../components/ui";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  ArrowRightIcon,
} from "../components/ui/Icons";

export const metadata = {
  title: "About Us",
  description: `About ${SITE.name} (${SITE.tagline}) — structured college data and free admission guidance from Begusarai, Bihar.`,
};

const BLOCKS = [
  {
    num: "01",
    title: "Purpose",
    body: "Students and parents across India—especially from Bihar—spend weeks sorting conflicting fees, outdated portals, and sales calls. We organize public higher-education datasets into a plain directory paired with direct human guidance.",
  },
  {
    num: "02",
    title: "Who operates CourseAdmission",
    body: `${SITE.tagline} operates out of Begusarai, Bihar. We advise Class 12 students and families comparing Engineering, Medical, Management, Law, Commerce, Pharmacy, Agriculture, and undergraduate degree options.`,
  },
  {
    num: "03",
    title: "Data hygiene",
    body: "Records are merged from AISHE higher-education exports and the Bihar Student Credit Card (MNSSBY) eligible-institution list. Accreditation grades (NAAC, NIRF, NBA) appear only when present in the underlying record.",
  },
  {
    num: "04",
    title: "What we offer",
    body: "Directory search by stream, state, district, and ownership; side-by-side college comparison; BSCC eligibility checks and document checklists; 2026 exam guides; and free phone or WhatsApp counselling.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-12 sm:py-16">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#1d4ed8]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#0f172a]">About Us</li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-[clamp(2rem,3.8vw,3rem)] font-extrabold leading-[1.1] text-[#0f172a]">
            About {SITE.tagline}.
          </h1>
          <p className="mt-3 max-w-[660px] text-[15.5px] leading-[1.6] text-[#475569]">
            Plain-spoken admission guidance backed by indexed AISHE and Bihar
            Student Credit Card records.
          </p>
        </Container>
      </section>

      <section className="py-14 md:py-16">
        <Container className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#e2e8f0]">
            {BLOCKS.map((block) => (
              <div key={block.num} className="border-r border-b border-[#e2e8f0] p-7">
                <span className="font-mono-num text-[12px] font-semibold text-[#1d4ed8]">
                  {block.num}
                </span>
                <h2 className="mt-3 font-display text-[21px] font-bold text-[#0f172a]">
                  {block.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569]">
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          <Card tone="navy" padding="p-7 sm:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-4">
                <span className="eyebrow-dark">Office &amp; desk</span>
                <h2 className="font-display text-[22px] font-bold text-white">
                  Contact information
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-[14px] text-[#cbd5e1]">
                  <p className="flex items-start gap-2.5">
                    <PhoneIcon size={15} className="mt-0.5 text-[#3b82f6] shrink-0" />
                    <span className="font-mono-num">{SITE.phone}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MailIcon size={15} className="mt-0.5 text-[#3b82f6] shrink-0" />
                    <span className="break-all">{SITE.email}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPinIcon size={15} className="mt-0.5 text-[#3b82f6] shrink-0" />
                    <span>{SITE.address}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <ClockIcon size={15} className="mt-0.5 text-[#3b82f6] shrink-0" />
                    <span>{SITE.hours}</span>
                  </p>
                </div>
              </div>
              <Button href="/counselling" variant="primary" size="lg" className="shrink-0">
                Book free call
                <ArrowRightIcon size={15} />
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
